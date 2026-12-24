'use client';

import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "cn";
import { motion } from 'framer-motion';
import { useState } from "react";

export default function RecurringCard() {
  const [activeTab, setTab] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');
  const [isEnabled, setIsEnabled] = useState<boolean>(false);

  return (
    <Card className="p-5.5">

      <div className="flex items-center gap-3">
        <span className="size-7 flex justify-center items-center rounded-full bg-primary-tint text-primary font-bold">
          4
        </span>
        <span className="font-bold text-base">Recurring</span>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-semibold">Buat invoice berulang otomatis</span>
          <span className="text-muted/90 text-[13px] font-medium">Invoice berikutnya: {'1 Jan 2027'}</span>
        </div>
        <Switch size={'md'} checked={isEnabled} onCheckedChange={setIsEnabled} />
      </div>

      <TabsTerms tab={activeTab} setTab={setTab} isEnabled={isEnabled} />

      <div className="flex gap-3">

        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Tanggal tiap periode</FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="anchorDay"
                type="number"
                defaultValue={1}
                disabled={!isEnabled}
              />
            </InputGroup>
          </Field>
        </div>

        <div className="flex-1 lg:max-w-1/2 max-w-full space-y-1">
          <Field>
            <FieldLabel htmlFor="inline-end-input" className="font-semibold -mb-1">Berakhir pada</FieldLabel>
            <InputGroup className="py-1">
              <InputGroupInput
                id="inline-end-input"
                name="endDate"
                type="date"
                defaultValue={'Transfer BCA, 14 hari'}
                disabled={!isEnabled}
              />
            </InputGroup>
          </Field>
        </div>

      </div>

    </Card>
  );
}

function TabsTerms({ tab, setTab, isEnabled }: { tab: string; setTab: (tab: 'weekly' | 'monthly' | 'yearly') => void; isEnabled: boolean; }) {
  const handleChange = (value: 'weekly' | 'monthly' | 'yearly') => {
    if (isEnabled) {
      setTab(value);
      // change next invoice date
    }
  };

  return (
    <Tabs
      className={cn('w-full px-4 lg:px-0', !isEnabled && 'opacity-60')}
      value={tab}
      onValueChange={handleChange}
    >
      <TabsList className={'w-full py-6 relative'}>
        <TabsTrigger
          className={'py-5.5 font-bold w-full relative z-10 transition-colors data-[state=active]:text-black text-muted-foreground hover:cursor-pointer'}
          value="weekly"
        >
          Mingguan
          {tab === "weekly" && (
            <motion.div
              layoutId="active-pill"
              className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10 border"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </TabsTrigger>
        <TabsTrigger
          className={'py-5.5 font-bold w-full relative z-10 transition-colors data-[state=active]:text-black text-muted-foreground hover:cursor-pointer'}
          value="monthly"
        >
          Bulanan
          {tab === "monthly" && (
            <motion.div
              layoutId="active-pill"
              className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10 border"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </TabsTrigger>
        <TabsTrigger
          className={'py-5.5 font-bold w-full relative z-10 transition-colors data-[state=active]:text-black text-muted-foreground hover:cursor-pointer'}
          value="yearly"
        >
          Tahunan
          {tab === "yearly" && (
            <motion.div
              layoutId="active-pill"
              className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10 border"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}