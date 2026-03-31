"use client";

import dynamic from "next/dynamic";

export const TrainingVolumeChart = dynamic(
  () =>
    import("@/components/charts/training-volume-chart-inner").then(
      (module) => module.TrainingVolumeChartInner,
    ),
  {
    ssr: false,
    loading: () => <div className="h-72 w-full rounded-xl bg-white/4" />,
  },
);
