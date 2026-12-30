'use client';

import { useInvoiceDraft } from "@/app/store/InvoiceDraftStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/components/ui/toast";
import { CategoryDetails, ProductDetails, ProductItem } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";
import { Check, ChevronDown, Plus, Trash } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import useHasHydrated from "@/hooks/useHasHydrated";

interface Props {
  defaultProduct: ProductDetails | null;
  myProducts: CategoryDetails[] | null;
}

export default function ChooseProductCard({ defaultProduct, myProducts }: Props) {
  const initialized = useRef(false);
  const items = useInvoiceDraft((s) => s.items);
  const setItems = useInvoiceDraft((s) => s.actions.setItems);
  const removeItem = useInvoiceDraft((s) => s.actions.removeItem);
  const setMyProducts = useInvoiceDraft((s) => s.actions.setMyProducts);

  const handleAddItem = () => {
    if (defaultProduct) {
      if (items) {
        setItems([...items, { ...defaultProduct, qty: 1, itemId: crypto.randomUUID() }]);
      } else {
        setItems([{ ...defaultProduct, qty: 1, itemId: crypto.randomUUID() }]);
      }
    }
  };

  const handleRemoveProduct = (itemId: string) => {
    removeItem(itemId);
  };

  useEffect(() => {
    if (!initialized.current && defaultProduct && myProducts) {
      setItems([{ ...defaultProduct, qty: 1, itemId: crypto.randomUUID() }]);
      setMyProducts(myProducts);
      initialized.current = true;
    }
  }, [defaultProduct, setItems, myProducts, setMyProducts]);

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

      {items?.map((item) => (
        <ProductCard
          key={item.itemId}
          item={item}
          onRemove={() => handleRemoveProduct(item.itemId)}
        />
      ))}

      <div>
        <Button
          variant={'outline'}
          className={'py-5 px-4 border-[1.5px] border-primary border-dotted text-primary font-bold hover:text-primary'}
          onClick={handleAddItem}
        >
          <Plus /> Tambah item
        </Button>
        <Button variant={'link'} className={'text-primary font-bold hover:no-underline hover:text-primary/90'}>Tambah produk baru</Button>
      </div>
    </Card>
  );
}

function ProductCard({ item, onRemove }: { item: ProductItem; onRemove: () => void; }) {
  const updateItem = useInvoiceDraft(s => s.actions.updateItem);

  return (
    <div className="animate-in fade-in-0 slide-in-from-top-2 duration-300 p-4 border bg-canvas/50 rounded-lg flex flex-col justify-between gap-3">
      <div className="flex gap-3">
        <div className="flex-1 flex items-start justify-between gap-4 max-w-full space-y-1">
          <Field className="w-full max-w-1/2">
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Produk<span className="text-red-700 -ml-1.5">*</span></FieldLabel>
            <PopoverProductItem item={item} />
          </Field>
          <Field className="w-full max-w-1/2">
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Deskripsi</FieldLabel>
            <InputGroup className="py-1 border-[1.5px]">
              <InputGroupInput
                id="inline-end-input"
                name="description"
                type="text"
                value={item?.description ?? ''}
                onChange={(e) => {
                  updateItem({
                    ...item,
                    description: e?.target?.value
                  });
                }}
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
                min={1}
                value={item.qty ?? ''}
                onChange={(e) => {
                  const val = e?.target?.value;
                  updateItem({
                    ...item,
                    qty: val === "" ? ("" as unknown as number) : Number(val),
                  });
                }}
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
                value={item.price ?? 0}
                onChange={(e) => {
                  updateItem({
                    ...item,
                    price: Number(e?.target?.value)
                  });
                }}
              />
            </InputGroup>
          </Field>
        </div>

        <div className="flex flex-col ml-auto">
          <span className="pl-14 text-[12px] text-muted/90 font-semibold">Jumlah</span>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[15px]">Rp {formatCurrency(item.price * item.qty, 1)}</span>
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

function PopoverProductItem({ item }: { item: ProductItem; }) {
  const hasHydrated = useHasHydrated();
  const [open, setOpen] = useState<boolean>(false);
  const currentProduct = useInvoiceDraft((s) => s.items?.find(i => i.itemId === item.itemId));

  return (
    <div className="flex-1 min-w-0 flex items-start">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className={cn(
                "w-full min-w-0 flex items-center justify-between px-3 py-5 gap-2 font-semibold",
                // 1. Warna default & hover (agar tidak berubah jadi abu-abu gelap)
                "bg-background text-foreground border-border hover:bg-emerald-50/50 hover:text-foreground",
                // 2. Warna saat popover sedang terbuka (Base UI & Radix UI)
                "aria-expanded:bg-transparent aria-expanded:border-primary aria-expanded:ring-2 aria-expanded:ring-emerald-600/15",
                "data-[state=open]:bg-primary/70 data-[state=open]:border-primary"
              )}
            >
              {hasHydrated ? (
                <>
                  <span className="truncate text-left">
                    {currentProduct?.name || "Pilih produk..."}
                  </span>
                  <ChevronDown className="size-4 shrink-0 opacity-60" />
                </>
              ) : (
                <div className="animate-pulse w-24 h-3 rounded bg-neutral-300" />
              )}
            </Button>
          }
        />
        <PopoverContent align="start" className="w-100 p-0">
          <CommandBox setOpen={setOpen} item={item} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

function CommandBox({ setOpen, item }: { setOpen: (open: boolean) => void; item: ProductItem; }) {
  const myProducts = useInvoiceDraft((s) => s.myProducts);

  return (
    <div className="flex flex-col gap-4 text-foreground">
      <Command className="w-100" >
        <CommandInput placeholder="Cari produk..." />
        <CommandList className="max-h-112 overflow-y-auto">
          <CommandEmpty className="text-muted text-base">Produk tidak ditemukan.</CommandEmpty>
          {
            myProducts.map((cat) => (
              <Fragment key={cat.id}>
                <CommandGroup>
                  <div className="flex justify-between px-2 pt-1 ">
                    <span className="font-semibold text-muted text-xs">{cat.name}</span>
                  </div>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup >
                  {
                    cat.products?.map((product) => (
                      <CommandItemComp key={`product-${product.id}`} category={cat.name} product={product} item={item} setOpen={setOpen} />
                    ))
                  }
                </CommandGroup>
              </Fragment>
            ))
          }
        </CommandList>
        <CommandSeparator />
        <CommandGroup>
          <div className="px-3 py-1.5 flex items-center justify-between">
            <Button variant={'link'} className={'px-0 font-bold'}>
              <Plus className="size-4.5" /> Tambah produk baru
            </Button>
          </div>
        </CommandGroup>
      </Command>
    </div >
  );
}

function CommandItemComp({ category, product, item, setOpen }: { category: string; product: ProductDetails; item: ProductItem; setOpen: (open: boolean) => void; }) {
  const myProducts = useInvoiceDraft((s) => s.myProducts);
  const updateItem = useInvoiceDraft((s) => s.actions.updateItem);

  const handleSelect = (value: string) => {
    const pickedProduct = myProducts
      .flatMap((cat) => cat.products)
      .find((p) => p.id === value);
    if (pickedProduct) {
      updateItem({
        itemId: item.itemId,
        id: pickedProduct.id,
        name: pickedProduct.name,
        description: pickedProduct.description,
        price: Number(pickedProduct.price),
        qty: 1
      });
    }
    toast.add({
      title: 'Produk diperbarui',
      description: `Diganti ke ${pickedProduct?.name}. Jumlah diatur ulang ke 1.`,
      type: 'info',
    });
    setOpen(false);
  };

  return (
    <CommandItem
      className="gap-3 py-3.5 hover:cursor-pointer"
      value={product.id}
      keywords={[product.name, category]}
      onSelect={handleSelect}
    >
      <div className="flex w-full min-w-0 items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-bold leading-snug text-foreground">
            {product.name}
          </span>
          <span className="line-clamp-2 text-xs leading-relaxed text-muted">
            {product.description}
          </span>
        </div>

        <span className="whitespace-nowrap text-xs font-medium tabular-nums text-foreground">
          Rp {product.price.toLocaleString("id-ID")}
        </span>
      </div>

      {
        item?.id === product.id &&
        <CommandShortcut><Check className="text-primary" /></CommandShortcut>
      }
    </CommandItem>
  );
}