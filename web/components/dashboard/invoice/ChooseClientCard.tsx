import { Card } from "@/components/ui/card";
import UserAvatar from "../UserAvatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";

export default function ChooseClientCard() {
  return (
    <Card className="p-5.5">
      <div className="flex items-center gap-3">
        <span className="size-7 flex justify-center items-center rounded-full bg-primary-tint text-primary font-bold">
          1
        </span>
        <span className="font-bold text-base">Klien</span>
      </div>

      <div className="p-4 border border-primary-light/50 bg-primary-tint/30 rounded-lg flex justify-between items-center">
        <div className="flex items-center gap-3">
          <UserAvatar name={'PT Maju Jaya'} />
          <div className="flex flex-col leading-4">
            <span className="font-bold">PT Maju Jaya</span>
            <span className="text-xs text-muted">{`finance@majujaya.co.id · Termin 14 hari · Tranfer Bank`}</span>
          </div>
        </div>
        <Button variant={'link'} className={'font-bold text-[13px]'}>Ganti</Button>
      </div>

      <div className="flex justify-center items-start gap-3">
        <Field className="flex-1 lg:max-w-1/2 max-w-full">
          <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Tanggal terbit<span className="text-red-500 -ml-1.5">*</span></FieldLabel>
          <InputGroup className="py-1">
            <InputGroupInput
              id="inline-end-input"
              name="startDate"
              type="date"
            />
          </InputGroup>
        </Field>

        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Jatuh tempo<span className="text-red-500 -ml-1.5">*</span></FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="endDate"
                type="date"
              />
            </InputGroup>
          </Field>
          <span className="text-[12px] text-muted/90 font-medium">Otomatis: terbit + 14 hari</span>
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