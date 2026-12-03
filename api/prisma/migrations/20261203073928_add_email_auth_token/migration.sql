-- AlterTable
ALTER TABLE "AuthToken" ADD COLUMN     "email" TEXT,
ALTER COLUMN "userId" DROP NOT NULL;
