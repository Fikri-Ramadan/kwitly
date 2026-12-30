'use client';

import { Card } from "@/components/ui/card";
import UserAvatar from "../UserAvatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { ClientDetails } from "@/lib/types";
import { useEffect, useRef, useState } from "react";
import { useInvoiceDraft } from "@/app/store/InvoiceDraftStore";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { Check, Plus, UserPlus } from "lucide-react";
import { DummyClient } from "@/lib/definitions";
import { toast } from "@/components/ui/toast";

type Props = {
  defaultClient: ClientDetails | null;
  myClients: ClientDetails[] | null;
};

export default function ChooseClientCard({ defaultClient, myClients }: Props) {
  const initialized = useRef(false);
  const issueDate = useInvoiceDraft((s) => s.issueDate);
  const dueDate = useInvoiceDraft((s) => s.dueDate);
  const clientDetails = useInvoiceDraft((s) => s.clientDetails);
  const setIssueDate = useInvoiceDraft((s) => s.actions.setIssueDate);
  const setDueDate = useInvoiceDraft((s) => s.actions.setDueDate);
  const setDefaultClient = useInvoiceDraft((s) => s.actions.setDefaultClient);
  const setMyClients = useInvoiceDraft((s) => s.actions.setMyClients);

  useEffect(() => {
    if (!initialized.current && defaultClient && myClients) {
      setDefaultClient(defaultClient);
      setMyClients(myClients);
      initialized.current = true;
    }
  }, [defaultClient, myClients, setDefaultClient, setMyClients]);

  return (
    <Card className="p-5.5">
      <div className="flex items-center gap-3">
        <span className="size-7 flex justify-center items-center rounded-full bg-primary-tint text-primary font-bold">
          1
        </span>
        <span className="font-bold text-base">Klien</span>
      </div>

      {
        defaultClient ? (
          <div className="p-4 border border-primary-light/50 bg-primary-tint/30 rounded-lg flex justify-between items-center">
            <div className="flex items-center gap-3">
              <UserAvatar name={'PT Maju Jaya'} />
              <div className="flex flex-col leading-4">
                <span className="font-bold">{clientDetails?.name}</span>
                <span className="text-xs text-muted">{`${clientDetails?.email} · Termin ${clientDetails?.paymentTermDays} hari${clientDetails?.paymentMethod ? `· ${clientDetails?.paymentMethod}` : ''}`}</span>
              </div>
            </div>
            <PopoverClient />
          </div>
        ) : (
          <div
            className="flex items-center justify-between rounded-xl border border-dashed border-primary-light/50 bg-primary-tint/30 p-4 transition-colors hover:bg-emerald-50/70"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <UserPlus className="size-5" />
              </div>
              <div className="max-w-4/5 flex flex-col">
                <span className="text-sm font-bold">
                  Belum ada klien
                </span>
                <span className="text-xs text-muted">
                  Tambahkan data klien baru untuk melanjutkan pembuatan invoice
                </span>
              </div>
            </div>

            <Button variant={'link'} className="shrink-0 text-sm font-semibold text-emerald-700">
              <Plus className="size-4" /> Tambah Klien
            </Button>
          </div>
        )
      }

      <div className="flex justify-center items-start gap-3">
        <Field className="flex-1 lg:max-w-1/2 max-w-full">
          <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Tanggal terbit<span className="text-red-500 -ml-1.5">*</span></FieldLabel>
          <InputGroup className="py-1">
            <InputGroupInput
              id="inline-end-input"
              name="issueDate"
              type="date"
              min={new Date().toLocaleDateString('en-CA')}
              defaultValue={new Date(issueDate).toLocaleDateString('en-CA')}
              onChange={(e) => {
                setIssueDate(new Date(e?.target?.value));
              }}
              suppressHydrationWarning
            />
          </InputGroup>
        </Field>

        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Jatuh tempo<span className="text-red-500 -ml-1.5">*</span></FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="dueDate"
                type="date"
                min={new Date(issueDate).toLocaleDateString('en-CA')}
                defaultValue={new Date(dueDate).toLocaleDateString('en-CA')}
                onChange={(e) => {
                  setDueDate(new Date(e?.target?.value));
                }}
                suppressHydrationWarning
              />
            </InputGroup>
          </Field>
          <span className="text-[12px] text-muted/90 font-medium">Otomatis: terbit + klien termin</span>
        </div>

        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Nomor invoice<span className="text-red-500 -ml-1.5">*</span></FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="invNumber"
                type="text"
                defaultValue={'INV-2026-0052'}
                disabled
              />
            </InputGroup>
          </Field>
          <span className="text-[12px] text-muted/90 font-medium">Dibuat otomatis</span>
        </div>
      </div>
    </Card>
  );
}

function PopoverClient() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="flex-1 max-w-full flex items-center justify-end">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant={'link'} className={'font-bold text-[13px]'}>
          <>
            <span>Ganti</span>
          </>
        </Button>} />
        <PopoverContent className={'w-132 mt-5 mr-107.5 p-0'}>
          <CommandBox setOpen={setOpen} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

function CommandBox({ setOpen }: { setOpen: (open: boolean) => void; }) {
  const myClients = useInvoiceDraft((s) => s.myClients);
  return (
    <div className="flex flex-col gap-4 text-foreground">
      <Command className="w-132" >
        <CommandInput placeholder="Cari klien..." />
        <CommandList>
          <CommandEmpty className="text-muted text-base">Klien tidak ditemukan.</CommandEmpty>
          <CommandGroup>
            <div className="flex justify-between px-2 pt-1 ">
              <span className="font-semibold text-muted text-xs">KLIEN ANDA</span>
              <span className="font-semibold text-muted text-xs">{myClients?.length}</span>
            </div>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup >
            {
              myClients?.map((item: any, index) => (
                <CommandItemComp key={`myclient-${index}`} item={item} setOpen={setOpen} />
              ))
            }
          </CommandGroup>
        </CommandList>
        <CommandGroup />
        <CommandSeparator />
        <CommandGroup>
          <div className="px-3 py-1.5 flex items-center justify-between">
            <Button variant={'link'} className={'px-0 font-bold'}>
              <Plus className="size-4.5" /> Tambah klien baru
            </Button>
            <span className="text-xs text-muted/90 font-medium">Jatuh tempo menyusaikan termin klien</span>
          </div>
        </CommandGroup>
      </Command>
    </div>
  );
}

function CommandItemComp({ item, setOpen }: { item: ClientDetails; setOpen: (open: boolean) => void; }) {
  const clientDetails = useInvoiceDraft((s) => s.clientDetails);
  const myClients = useInvoiceDraft((s) => s.myClients);
  const setClient = useInvoiceDraft((s) => s.actions.setClient);

  const handleSelect = (value: string) => {
    const pickedClient = myClients?.find((c) => c.id === value);
    if (pickedClient) setClient(pickedClient);
    toast.add({
      title: 'Jatuh tempo diperbarui',
      description: 'Jatuh tempo mengikuti termin klien terbaru',
      type: 'info',
    });
    setOpen(false);
  };

  return (
    <CommandItem className="gap-4 py-4 hover:cursor-pointer" value={item.id} onSelect={handleSelect}>
      <div className="w-full flex items-center gap-3">
        <UserAvatar name={item.name} />
        <div className="flex-1 flex justify-between items-center leading-4">
          <div className="flex flex-col justify-between">
            <span className="font-bold">{item.name}</span>
            <span className="text-xs text-muted">{`${item.email}`}</span>
          </div>
          <span className="text-xs text-muted">{`${item.paymentTermDays} hari${item?.paymentMethod ? ` · ${item?.paymentMethod}` : ''}`}</span>
        </div>
      </div>
      {
        clientDetails?.id === item.id &&
        <CommandShortcut><Check className="text-primary" /></CommandShortcut>
      }
    </CommandItem>
  );
}