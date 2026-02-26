"use client";

import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
);

// Disable default legend globally for cleaner look
ChartJS.defaults.plugins.legend.display = false;
ChartJS.defaults.elements.point.radius = 0;
ChartJS.defaults.elements.point.hoverRadius = 6;
ChartJS.defaults.elements.point.hoverBackgroundColor = "#3b82f6";
ChartJS.defaults.elements.line.tension = 0.4;

interface AreaChartProps {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    bgFrom: string;
    bgTo?: string;
  }[];
  height?: number;
  showLegend?: boolean;
}

export function AreaChart({
  labels,
  datasets,
  height = 300,
  showLegend = false,
}: AreaChartProps) {
  const data: ChartData<"line"> = {
    labels,
    datasets: datasets.map((ds) => ({
      label: ds.label,
      data: ds.data,
      borderColor: ds.borderColor,
      borderWidth: 2.5,
      fill: true,
      backgroundColor: (ctx: any) => {
        const chart = ctx.chart;
        const { ctx: canvasCtx, chartArea } = chart;
        if (!chartArea) return ds.bgFrom;
        const gradient = canvasCtx.createLinearGradient(
          0,
          chartArea.top,
          0,
          chartArea.bottom,
        );
        gradient.addColorStop(0, ds.bgFrom);
        gradient.addColorStop(1, ds.bgTo || "rgba(0,0,0,0)");
        return gradient;
      },
      pointBackgroundColor: ds.borderColor,
      pointBorderColor: "#fff",
      pointBorderWidth: 2,
    })),
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: {
        display: showLegend,
        position: "top",
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 12, family: "Inter" },
        },
      },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleFont: { size: 13, family: "Inter", weight: 600 },
        bodyFont: { size: 12, family: "Inter" },
        padding: 12,
        cornerRadius: 10,
        borderColor: "rgba(59, 130, 246, 0.2)",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { size: 11, family: "Inter" },
          color: "var(--chart-text)",
        },
        border: { display: false },
      },
      y: {
        grid: { color: "var(--chart-grid)" },
        ticks: {
          font: { size: 11, family: "Inter" },
          color: "var(--chart-text)",
        },
        border: { display: false },
      },
    },
  };

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
}

interface BarChartProps {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string | string[];
    borderRadius?: number;
  }[];
  height?: number;
  horizontal?: boolean;
}

export function BarChart({
  labels,
  datasets,
  height = 300,
  horizontal = false,
}: BarChartProps) {
  const data: ChartData<"bar"> = {
    labels,
    datasets: datasets.map((ds) => ({
      label: ds.label,
      data: ds.data,
      backgroundColor: ds.backgroundColor,
      borderRadius: ds.borderRadius ?? 8,
      borderSkipped: false,
      barPercentage: 0.6,
      categoryPercentage: 0.7,
    })),
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: horizontal ? "y" : "x",
    plugins: {
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleFont: { size: 13, family: "Inter", weight: 600 },
        bodyFont: { size: 12, family: "Inter" },
        padding: 12,
        cornerRadius: 10,
      },
    },
    scales: {
      x: {
        grid: { display: horizontal, color: "var(--chart-grid)" },
        ticks: {
          font: { size: 11, family: "Inter" },
          color: "var(--chart-text)",
        },
        border: { display: false },
      },
      y: {
        grid: { display: !horizontal, color: "var(--chart-grid)" },
        ticks: {
          font: { size: 11, family: "Inter" },
          color: "var(--chart-text)",
        },
        border: { display: false },
      },
    },
  };

  return (
    <div style={{ height }}>
      <Bar data={data} options={options} />
    </div>
  );
}

interface DoughnutChartProps {
  labels: string[];
  data: number[];
  colors: string[];
  height?: number;
  cutout?: string;
  centerText?: string;
  centerSubtext?: string;
}

export function DoughnutChart({
  labels,
  data,
  colors,
  height = 250,
  cutout = "72%",
  centerText,
  centerSubtext,
}: DoughnutChartProps) {
  const chartData: ChartData<"doughnut"> = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors,
        borderWidth: 0,
        spacing: 3,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 16,
          font: { size: 12, family: "Inter" },
          color: "var(--chart-text)",
        },
      },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleFont: { size: 13, family: "Inter", weight: 600 },
        bodyFont: { size: 12, family: "Inter" },
        padding: 12,
        cornerRadius: 10,
      },
    },
  };

  return (
    <div style={{ height, position: "relative" }}>
      <Doughnut data={chartData} options={options} />
      {centerText && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{ marginBottom: "40px" }}
        >
          <span className="text-2xl font-bold font-display">{centerText}</span>
          {centerSubtext && (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {centerSubtext}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// Mini sparkline using Chart.js
interface SparklineChartProps {
  data: number[];
  color: string;
  width?: number;
  height?: number;
}

export function SparklineChart({
  data,
  color,
  width = 100,
  height = 36,
}: SparklineChartProps) {
  const chartData: ChartData<"line"> = {
    labels: data.map((_, i) => ""),
    datasets: [
      {
        data,
        borderColor: color,
        borderWidth: 2,
        fill: true,
        backgroundColor: (ctx: any) => {
          const chart = ctx.chart;
          const { ctx: canvasCtx, chartArea } = chart;
          if (!chartArea) return "transparent";
          const gradient = canvasCtx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom,
          );
          gradient.addColorStop(0, color + "30");
          gradient.addColorStop(1, color + "00");
          return gradient;
        },
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 0,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div style={{ width, height }}>
      <Line data={chartData} options={options} />
    </div>
  );
}
