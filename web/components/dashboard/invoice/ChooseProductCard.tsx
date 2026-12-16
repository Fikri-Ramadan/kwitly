'use client';

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { formatCurrency } from "@/lib/utils";
import { ChevronDown, Plus, Trash } from "lucide-react";
import { useState } from "react";

type ProductItem = {
  id: string;
  name: string;
  qty: number;
  price: number;
};

export default function ChooseProductCard() {
  const [products, setProducts] = useState<ProductItem[]>([
    { id: crypto.randomUUID(), name: '', qty: 1, price: 0 },
  ]);

  const handleAddProduct = () => {
    setProducts((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: '', qty: 1, price: 0 },
    ]);
  };

  const handleRemoveProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <Card className="p-5.5">
      <div className="flex items-center gap-3">
        <span className="size-7 flex justify-center items-center rounded-full bg-primary-tint text-primary font-bold">
          2
        </span>
        <span className="font-bold text-base">Item</span>
      </div>

      <span className="text-muted text-[13px]">
        Pilih produk untuk mengisi deskripsi dan harga otomatis. Harga tetap bisa diubah per invoice.
      </span>

      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          // product={product}
          onRemove={() => handleRemoveProduct(product.id)}
        />
      ))}

      <div>
        <Button
          variant={'outline'}
          className={'py-5 px-4 border-[1.5px] border-primary border-dotted text-primary font-bold hover:text-primary'}
          onClick={handleAddProduct}
        >
          <Plus /> Tambah item
        </Button>
        <Button variant={'link'} className={'text-primary font-bold hover:no-underline hover:text-primary/90'}>Tambah produk baru</Button>
      </div>

    </Card>
  );
}

function ProductCard({ onRemove }: { onRemove: () => void; }) {
  return (
    <div className="animate-in fade-in-0 slide-in-from-top-2 duration-300 p-4 border bg-canvas/50 rounded-lg flex flex-col justify-between gap-3">
      <div className="flex gap-3">
        <PopoverProduct />
        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Deskripsi</FieldLabel>
            <InputGroup className="py-1 border-[1.5px]">
              <InputGroupInput
                id="inline-end-input"
                name="description"
                type="text"
                defaultValue={'Paket logo + 2 revisi'}
              />
            </InputGroup>
          </Field>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="lg:max-w-1/6 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Qty</FieldLabel>
            <InputGroup className="py-1 border-[1.5px]">
              <InputGroupInput
                id="inline-end-input"
                name="qty"
                type="number"
                defaultValue={1}
              />
            </InputGroup>
          </Field>
        </div>

        <div className="lg:max-w-1/3 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Harga satuan(Rp)</FieldLabel>
            <InputGroup className="py-1 border-[1.5px]">
              <InputGroupInput
                id="inline-end-input"
                name="price"
                type="number"
                defaultValue={3500000}
              />
            </InputGroup>
          </Field>
        </div>

        <div className="flex flex-col ml-auto">
          <span className="pl-14 text-[12px] text-muted/90 font-semibold">Jumlah</span>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[15px]">Rp {formatCurrency(3500000, 1)}</span>
            <Button
              variant={'outline'}
              className={'py-4.5 px-3 border-[1.75px]'}
              onClick={onRemove}
            ><Trash className="text-danger-fg" /></Button>
          </div>
        </div>
      </div>

    </div>
  );
}

function PopoverProduct() {
  return (
    <div className="flex-1 lg:max-w-1/2 max-w-full">
      <Field>
        <FieldLabel htmlFor="inline-end-input" className="text-[13px] font-semibold -mb-1">Produk<span className="text-red-500 -ml-1.5">*</span></FieldLabel>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" className="py-5 px-2 text-sm font-semibold flex justify-between items-center border-[1.75px] hover:cursor-pointer hover:opacity-95 hover:bg-transparent">
            <>
              <span>{'Desain Logo'}</span>
              <ChevronDown />
            </>
          </Button>} />
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Title</PopoverTitle>
              <PopoverDescription>Description text here.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
        <span className="text-[12px] text-muted/90 font-medium -mt-0.5">Desain · Harga default Rp {formatCurrency(3500000, 1)}</span>
      </Field>
    </div>

  );
}