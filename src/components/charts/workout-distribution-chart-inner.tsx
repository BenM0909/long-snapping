"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { WorkoutDistributionPoint } from "@/lib/types";

const colors = ["#85adff", "#6c9fff", "#0070eb", "#ff7439", "#4b596e"];

export function WorkoutDistributionChartInner({
  data,
}: {
  data: WorkoutDistributionPoint[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            dataKey="value"
            innerRadius={68}
            outerRadius={92}
            paddingAngle={3}
          >
            {data.map((entry, index) => (
              <Cell fill={colors[index % colors.length]} key={entry.name} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "#131313",
              border: "1px solid rgba(133,173,255,0.12)",
              borderRadius: 16,
              color: "#fff",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
