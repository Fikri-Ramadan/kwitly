import { BadRequestException, ConflictException, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../mail/mail.service.js';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { RegisterDto } from './dto/auth.dto.js';

export const OneTimeTokenValues = ['EMAIL_VERIFY', 'MAGIC_LINK', 'FORGOT_PASS'] as const;
export type OneTimeType = (typeof OneTimeTokenValues)[number];
type TokenType = OneTimeType | 'REFRESH';

const BCRYPT_ROUNDS = 12;
const EMAIL_VERIFY_TTL_MS = 24 * 60 * 60 * 1000; // 24 Hours
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 Days
const MAGIC_LINK_TTL_MS = 15 * 60 * 1000; // 15 Minutes
const FORGOT_PASS_TTL_MS = 60 * 60 * 1000; // 60 Minutes
export const ACCESS_TOKEN_TTL_S = 15 * 60; // 15 Minutes
const REFRESH_GRACE_MS = 10000; // 10 Seconds

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private config: ConfigService,
    private userService: UserService,
    private jwtService: JwtService,
    private prisma: PrismaService,
    private mailService: MailService
  ) { }

  async requestMagicLink(email: string, next?: string) {
    const user = await this.userService.upsert(email);
    await this.invalidateTokens(user.id, 'MAGIC_LINK');
    const token = await this.createToken(user.id, 'MAGIC_LINK', MAGIC_LINK_TTL_MS);
    await this.mailService.sendMagicLink(user.email, this.webLink('/api/verify-magic-link', { next, token }));
  }

  async verifyMagicLink(token: string) {
    const userId = await this.consumeToken(token, 'MAGIC_LINK');
    const user = await this.userService.findById(userId);
    if (!user.emailVerified) {
      await this.userService.markEmailVerifiedAndResetPassword(user.id);
    }
    return await this.issueSession(user);
  }

  async register(data: RegisterDto) {
    const user = await this.userService.findByEmail(data.email);

    if (user?.emailVerified) throw new ConflictException('This email is already registered. Please sign in using a magic link, or set a password via "Forgot password".');

    const hashedPassword = await bcrypt.hash(data.password, BCRYPT_ROUNDS);
    if (user) {
      await this.userService.upsertUnverifiedEmail(
        user.id,
        hashedPassword,
        data.name,
        data.company
      );
    } else {
      await this.userService.create(
        data.email,
        hashedPassword,
        data.name,
        data.company
      );
    }
  }

  async resendMail(type: OneTimeType, email: string) {
    const user = await this.userService.findByEmail(email);
    switch (type) {
      case 'EMAIL_VERIFY': {
        if (user.emailVerified) {
          return { alreadyVerified: true, };
        }
        await this.invalidateTokens(user.id, 'EMAIL_VERIFY');
        const token = await this.createToken(user.id, 'EMAIL_VERIFY', EMAIL_VERIFY_TTL_MS);
        await this.mailService.sendVerification(email, this.webLink('/verify-email', { token }));
        break;
      }
      case 'MAGIC_LINK': {
        await this.invalidateTokens(user.id, 'MAGIC_LINK');
        const token = await this.createToken(user.id, 'MAGIC_LINK', MAGIC_LINK_TTL_MS);
        await this.mailService.sendMagicLink(user.email, this.webLink('/verify-magic-link', { token }));
        break;
      }
      case 'FORGOT_PASS': {
        await this.invalidateTokens(user.id, 'FORGOT_PASS');
        const token = await this.createToken(user.id, 'FORGOT_PASS', FORGOT_PASS_TTL_MS);
        await this.mailService.sendForgotLink(user.email, this.webLink('/forgot-password', { token }));
        break;
      }
    }
  }

  async verifyEmail(token: string) {
    const userId = await this.consumeToken(token, 'EMAIL_VERIFY');
    await this.userService.markEmailVerified(userId);
  }

  async login(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    const valid = user?.password ?
      await bcrypt.compare(password, user.password) :
      (await bcrypt.hash(password, BCRYPT_ROUNDS), false);
    if (!valid) throw new BadRequestException('Invalid credentials.');
    if (!user.emailVerified) throw new BadRequestException('Email not yet verified.');

    return await this.issueSession(user);
  }

  async refresh(raw: string) {
    const invalid = new UnauthorizedException('The session has ended. Please log in again.');
    const now = new Date();

    const record = await this.prisma.authToken.findUnique({
      where: { tokenHash: this.sha256(raw) },
      include: { user: true }
    });

    if (!record || record.type !== 'REFRESH' || record.expiresAt < now || record.revokedAt)
      throw invalid;

    let usedAt = record.usedAt;

    if (!usedAt) {
      const { count } = await this.prisma.authToken.updateMany({
        where: { id: record.id, usedAt: null, revokedAt: null },
        data: { usedAt: now }
      });

      if (count === 1)
        return await this.issueSession(record.user, record.familyId ?? undefined);

      const latest = await this.prisma.authToken.findUnique({
        where: { id: record.id },
        select: { usedAt: true, revokedAt: true },
      });

      if (!latest || latest.revokedAt)
        throw invalid;

      usedAt = latest.usedAt;
    }

    if (!usedAt || now.getTime() - usedAt.getTime() > REFRESH_GRACE_MS) {
      if (record.familyId) await this.revokeFamily(record.familyId);
      throw invalid;
    }

    return await this.issueSession(record.user, record.familyId ?? undefined);
  }

  async logout(raw: string) {
    const record = await this.prisma.authToken.findUnique({
      where: { tokenHash: this.sha256(raw) }
    });
    if (record?.type === 'REFRESH' && record.familyId)
      await this.revokeFamily(record.familyId);
  }

  async requestResetPassword(email: string) {
    const user = await this.userService.findByEmail(email);
    await this.invalidateTokens(user.id, 'FORGOT_PASS');
    const token = await this.createToken(user.id, 'FORGOT_PASS', FORGOT_PASS_TTL_MS);
    await this.mailService.sendForgotLink(user.email, this.webLink('/reset-password', { token }));
  }

  async resetPassword(token: string, password: string) {
    const userId = await this.consumeToken(token, 'FORGOT_PASS');
    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: { password: hashedPassword, emailVerified: true }
      }),
      this.prisma.authToken.updateMany({
        where: {
          userId, usedAt: null,
          type: { in: ['FORGOT_PASS', 'REFRESH', 'MAGIC_LINK'] }
        },
        data: { usedAt: new Date() }
      }),
      this.prisma.authToken.updateMany({
        where: { userId, type: 'REFRESH', revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);
  }

  private async issueSession(
    user: { id: string, email: string; },
    familyId: string = randomUUID()
  ) {
    const accessToken = await this.jwtService.signAsync({
      sub: user.id, email: user.email
    });
    const refreshToken = await this.createToken(user.id, 'REFRESH', REFRESH_TTL_MS, familyId);

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer' as const,
      expiresIn: ACCESS_TOKEN_TTL_S,
      refreshExpiresIn: REFRESH_TTL_MS
    };
  }

  private async createToken(userId: string, type: TokenType, ttlMs: number, familyId?: string) {
    const raw = randomBytes(32).toString('base64url');
    await this.prisma.authToken.create({
      data: {
        userId,
        type,
        familyId,
        tokenHash: this.sha256(raw),
        expiresAt: new Date(Date.now() + ttlMs)
      }
    });
    return raw;
  }

  private async consumeToken(raw: string, type: OneTimeType) {
    const invalid = new BadRequestException('The token is invalid or has expired.');

    const record = await this.prisma.authToken.findUnique({
      where: { tokenHash: this.sha256(raw) }
    });

    if (!record || record.type !== type ||
      record.usedAt || record.expiresAt < new Date()
    ) throw invalid;

    const { count } = await this.prisma.authToken.updateMany({
      where: { tokenHash: this.sha256(raw), usedAt: null },
      data: { usedAt: new Date() }
    });

    if (count !== 1) throw invalid;
    return record.userId;
  }

  private async invalidateTokens(userId: string, type: TokenType) {
    await this.prisma.authToken.updateMany({
      where: { userId, type, usedAt: null },
      data: { usedAt: new Date() }
    });
  }

  private async revokeFamily(familyId: string) {
    await this.prisma.authToken.updateMany({
      where: { familyId, revokedAt: null },
      data: { revokedAt: new Date() }
    });
  }

  private sha256(value: string) {
    return createHash('sha256').update(value).digest('hex');
  }

  private webLink(path: string, params: Record<string, string | undefined> = {}) {
    const url = new URL(path, this.config.getOrThrow<string>('WEB_URL'));
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') url.searchParams.set(key, value);
    }
    return url.toString();
  }

  @Cron(CronExpression.EVERY_DAY_AT_3AM, {
    timeZone: 'Asia/Jakarta'
  })
  async cleanUpToken() {
    const { count } = await this.prisma.authToken.deleteMany({
      where: { expiresAt: { lt: new Date() } },
    });
    this.logger.log(`Total refresh tokens removed: ${count}`);
  }
}
