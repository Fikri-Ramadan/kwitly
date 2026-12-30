'use client';

import { useInvoiceDraft } from "@/app/store/InvoiceDraftStore";
import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group";

export default function TaxNoteCard() {
  const taxDetails = useInvoiceDraft((s) => s.taxDetails);
  const setTaxDetails = useInvoiceDraft((s) => s.actions.setTaxDetails);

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
                min={0}
                type="number"
                defaultValue={taxDetails.percent}
                onChange={(e) => {
                  setTaxDetails({
                    ...taxDetails,
                    percent: Number(e?.target?.value)
                  });
                }}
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
                defaultValue={taxDetails.paymentTerms}
                onChange={(e) => {
                  setTaxDetails({
                    ...taxDetails,
                    paymentTerms: e?.target?.value
                  });
                }}
              />
            </InputGroup>
          </Field>
        </div>

      </div>

      <div className="flex-1 max-w-full space-y-1">
        <Field>
          <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Catatan untuk klien</FieldLabel>
          <InputGroup className="py-1">
            <InputGroupTextarea
              defaultValue={taxDetails.note}
              onChange={(e) => {
                setTaxDetails({
                  ...taxDetails,
                  note: e?.target?.value
                });
              }}
            />
          </InputGroup>
        </Field>
      </div>

    </Card>
  );
}