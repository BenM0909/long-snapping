"use client";

import dynamic from "next/dynamic";

export const WorkoutDistributionChart = dynamic(
  () =>
    import("@/components/charts/workout-distribution-chart-inner").then(
      (module) => module.WorkoutDistributionChartInner,
    ),
  {
    ssr: false,
    loading: () => <div className="h-72 w-full rounded-xl bg-white/4" />,
  },
);
