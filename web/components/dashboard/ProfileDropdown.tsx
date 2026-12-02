"use client";

import {
  House,
  LogOut,
  ShieldCheck,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import UserAvatar from "./UserAvatar";
import { UserAvatarProps } from "@/lib/definitions";
import { logout } from "@/actions/auth";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";

interface ProfileDropdownProps extends UserAvatarProps {
  company?: string;
}

export function ProfileDropdown({ src, name, email }: ProfileDropdownProps) {
  const [openDialog, setOpenDialog] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogout = () => {
    startTransition(async () => {
      await logout();
      setOpenDialog(false);
      router.replace('/sign-in');
      router.refresh();
    });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="size-14 rounded-full aria-expanded:border-2 aria-expanded:border-primary"
            >
              <UserAvatar src={src} name={name} className="size-11" />
            </Button>
          }
        />
        <DropdownMenuContent
          align="end"
          className={'w-80 shadow-xl'}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <div className="flex items-center gap-2 text-black p-2.5 rounded-lg">
                <UserAvatar name={name} className="size-12" />
                <div className="flex flex-col items-start justify-center">
                  <span className="font-semibold text-base">{name}</span>
                  <span className="text-muted font-medium text-sm">{email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className={'mx-2.5'} />

          <DropdownMenuGroup className={'space-y-3 px-2 py-2.5'}>
            <DropdownMenuItem
              onClick={() => router.push('/dashboard/profile')}
              className="p-2 text-black focus:text-muted focus:bg-nav-muted/10 cursor-pointer"
            >
              <User className="mr-2 size-9 bg-slate-200/50 p-2.5 rounded-md" />
              <div className="flex flex-col items-start justify-center leading-5">
                <span className="text-black font-medium">Profile saya</span>
                <span className="text-muted text-xs">Nama dan nomor telepon</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push('/dashboard/profile')}
              className="p-2 text-black focus:text-muted focus:bg-nav-muted/10 cursor-pointer"
            >
              <House className="mr-2 size-9 bg-slate-200/50 p-2.5 rounded-md" />
              <div className="flex flex-col items-start justify-center leading-5">
                <span className="text-black font-medium">Bisnis & logo</span>
                <span className="text-muted text-xs">Tampil di setiap invoice</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push('/dashboard/profile')}
              className="p-2 text-black focus:text-muted focus:bg-nav-muted/10 cursor-pointer"
            >
              <ShieldCheck className="mr-2 size-9 bg-slate-200/50 p-2.5 rounded-md" />
              <div className="flex flex-col items-start justify-center leading-5">
                <span className="text-black font-medium">Keamanan</span>
                <span className="text-muted text-xs">Password dan sesi aktif</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className={'mx-2.5'} />

          <DropdownMenuGroup className={'space-y-3 px-2 py-2.5'}>
            <DropdownMenuItem
            variant="destructive"
              onClick={() => setOpenDialog(true)}
              className="p-2 font-semibold focus:bg-danger-bg/35! cursor-pointer"
            >
              <LogOut className="mr-2 size-9 bg-danger-bg p-2.5 rounded-md" />
              <span className="text-destructive">Keluar</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>

        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md bg-white border-line text-ink shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-ink font-semibold">
              Konfirmasi Keluar
            </DialogTitle>
            <DialogDescription className="text-muted">
              Apakah Anda yakin ingin keluar dari akun ini?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 bg-canvas/60 rounded-b-xl border-t border-line sm:justify-end">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  disabled={isPending}
                  className="border-line bg-white text-ink hover:bg-canvas"
                >
                  Batal
                </Button>
              }
            />
            <Button
              type="button"
              onClick={handleLogout}
              disabled={isPending}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {isPending ? 'Sedang keluar...' : 'Ya, Keluar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
