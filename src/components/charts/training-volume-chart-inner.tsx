"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { TrendPoint } from "@/lib/types";

export function TrainingVolumeChartInner({
  data,
  dataKey = "minutes",
}: {
  data: TrendPoint[];
  dataKey?: "minutes" | "sessions";
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="volumeFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#85adff" stopOpacity={0.36} />
              <stop offset="100%" stopColor="#85adff" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            tick={{ fill: "#adaaaa", fontSize: 11 }}
            tickLine={false}
          />
          <YAxis
            axisLine={false}
            tick={{ fill: "#adaaaa", fontSize: 11 }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "#131313",
              border: "1px solid rgba(133,173,255,0.12)",
              borderRadius: 16,
              color: "#fff",
            }}
            cursor={{ stroke: "rgba(133,173,255,0.3)" }}
          />
          <Area
            dataKey={dataKey}
            fill="url(#volumeFill)"
            stroke="#85adff"
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

