"use client";

import { useEffect, useRef } from "react";
import { BarChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  type GridComponentOption,
  type TooltipComponentOption,
} from "echarts/components";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import type { BarSeriesOption } from "echarts/charts";
import type { ComposeOption } from "echarts/core";

type ChartOption = ComposeOption<
  GridComponentOption | TooltipComponentOption | BarSeriesOption
>;

echarts.use([BarChart, GridComponent, TooltipComponent, CanvasRenderer]);

export function EchartsPlaceholder() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) {
      return;
    }

    const chart = echarts.init(chartRef.current);
    const option: ChartOption = {
      tooltip: {},
      grid: { left: 40, right: 24, top: 24, bottom: 32 },
      xAxis: { type: "category", data: ["需求", "数据", "AI", "交付"] },
      yAxis: { type: "value" },
      series: [
        {
          type: "bar",
          data: [3, 2, 1, 2],
          itemStyle: { color: "#155e75" },
        },
      ],
    };

    chart.setOption(option);

    const resize = () => chart.resize();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      chart.dispose();
    };
  }, []);

  return (
    <section className="rounded-md border border-border bg-white p-4">
      <div ref={chartRef} className="h-72 w-full" role="img" aria-label="mock chart" />
    </section>
  );
}
