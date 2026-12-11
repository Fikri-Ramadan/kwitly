"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type ChartConfig, ChartContainer } from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/utils";

const revenueData = [
  { month: "Nov", value: 9 },
  { month: "Des", value: 13 },
  { month: "Jan", value: 10 },
  { month: "Feb", value: 15 },
  { month: "Mar", value: 12 },
  { month: "Apr", value: 16 },
  { month: "Mei", value: 11 },
  { month: "Jun", value: 17 },
  { month: "Jul", value: 14 },
  { month: "Agu", value: 22 },
  { month: "Sep", value: 19 },
  { month: "Okt", value: 32.8 },
];

const chartConfig = {
  value: { label: "Pendapatan lunas", color: "#14b8a6" },
} satisfies ChartConfig;

const COLOR_IDLE = "#cfe6e1";
const GRADIENT_ID = "revenue-active-gradient";
const CHART_MARGIN = { top: 36, right: 8, left: 0, bottom: 0 };

type Period = "6" | "12";

type BarShapeProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  index?: number;
};

const formatJt = (value: number) =>
  `Rp ${formatCurrency(value, 1)} jt`;

function roundedTopPath(x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h);
  return [
    `M${x},${y + h}`,
    `V${y + rr}`,
    `Q${x},${y} ${x + rr},${y}`,
    `H${x + w - rr}`,
    `Q${x + w},${y} ${x + w},${y + rr}`,
    `V${y + h}`,
    "Z",
  ].join(" ");
}

function getNiceScale(maxValue: number, intervals = 4) {
  if (!Number.isFinite(maxValue) || maxValue <= 0) {
    return { max: 10, ticks: [0, 5, 10] };
  }

  const target = maxValue * 1.05;
  const rawStep = target / intervals;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const residual = rawStep / magnitude;
  const niceResidual =
    residual <= 1 ? 1 : residual <= 2 ? 2 : residual <= 2.5 ? 2.5 : residual <= 5 ? 5 : 10;

  const step = niceResidual * magnitude;
  const max = Math.ceil(target / step) * step;
  const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) =>
    Math.round(i * step * 1e6) / 1e6
  );

  return { max, ticks };
}

export function RevenueBarChart() {
  const [period, setPeriod] = React.useState<Period>("6");
  const [hovered, setHovered] = React.useState<number | null>(null);

  const data = React.useMemo(
    () => revenueData.slice(-Number(period)),
    [period]
  );

  const { max: yMax, ticks: yTicks } = React.useMemo(
    () => getNiceScale(Math.max(...data.map((d) => d.value))),
    [data]
  );

  const activeIndex = hovered ?? data.length - 1;

  const renderBar = ({
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    index = 0,
  }: BarShapeProps) => {
    const isActive = index === activeIndex;
    const value = data[index]?.value;
    const cx = x + width / 2;
    const label = value !== undefined ? formatJt(value) : "";
    const badgeW = label.length * 6.4 + 20;

    return (
      <g>
        <path
          d={roundedTopPath(x, y, width, height, 8)}
          fill={isActive ? `url(#${GRADIENT_ID})` : COLOR_IDLE}
        />
        {isActive && label && (
          <g pointerEvents="none">
            <rect
              x={cx - badgeW / 2}
              y={y - 40}
              width={badgeW}
              height={28}
              rx={8}
              fill="#0f172a"
            />
            <path
              d={`M${cx - 6},${y - 12} L${cx},${y - 6} L${cx + 6},${y - 12} Z`}
              fill="#0f172a"
            />
            <text
              x={cx}
              y={y - 26}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize={12}
              fontWeight={600}
            >
              {label}
            </text>
          </g>
        )}
      </g>
    );
  };

  return (
    <Card className="w-full max-w-xl rounded-2xl border-0">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <CardTitle className="text-base font-bold">Pendapatan lunas</CardTitle>
          <CardDescription>Total diterima per bulan</CardDescription>
        </div>

        <Tabs
          value={period}
          onValueChange={(v) => {
            setPeriod(v as Period);
            setHovered(null);
          }}
        >
          <TabsList className="h-auto rounded-xl bg-slate-100 p-1">
            <TabsTrigger
              value="6"
              className="rounded-lg px-4 py-1.5 text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              6 bulan
            </TabsTrigger>
            <TabsTrigger
              value="12"
              className="rounded-lg px-4 py-1.5 text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              12 bulan
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[260px] w-full [&_svg]:overflow-visible"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={CHART_MARGIN}
            onMouseLeave={() => setHovered(null)}
          >
            <defs>
              <linearGradient id={GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2dd4bf" />
                <stop offset="100%" stopColor="#0f766e" />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} stroke="#eef0f3" />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <YAxis
              domain={[0, yMax]}
              ticks={yTicks}
              tickLine={false}
              axisLine={false}
              width={44}
              tickMargin={8}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              tickFormatter={(v: number) =>
                v === 0 ? "0" : `${v.toLocaleString("id-ID")} jt`
              }
            />

            <Bar
              dataKey="value"
              shape={renderBar}
              maxBarSize={50}
              onMouseEnter={(_, index) => setHovered(index)}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}