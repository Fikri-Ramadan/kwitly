import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

export default function TaxNoteCard() {
  return (
    <Card className="p-5.5">

      <div className="flex items-center gap-3">
        <span className="size-7 flex justify-center items-center rounded-full bg-primary-tint text-primary font-bold">
          3
        </span>
        <span className="font-bold text-base">Pajak & catatan</span>
      </div>

      <div className="flex justify-center items-start gap-3">
        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Pajak(%)</FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="taxPercet"
                type="number"
                defaultValue={11}
              />
            </InputGroup>
          </Field>
          <span className="text-[12px] text-muted/90 font-medium">PPN</span>
        </div>

        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Ketentuan pembayaran</FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="paymentTerm"
                type="text"
                defaultValue={'Transfer BCA, 14 hari'}
              />
            </InputGroup>
          </Field>
        </div>

      </div>

      <div className="flex-1 max-w-full space-y-1">
        <Field>
          <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Ketentuan pembayaran</FieldLabel>
          <InputGroup className="py-1">
            <Textarea defaultValue={'Terimakasih atas kerjsamanya.'} />
          </InputGroup>
        </Field>
      </div>

    </Card>
  );
}