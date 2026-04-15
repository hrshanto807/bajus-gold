"use client";

import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  BarElement,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import styles from "./Dashboard.module.scss";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  Filler
);

interface TooltipContext {
  parsed: { y: number | null };
}

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Legend, Tooltip, Filler);

const labels = ["15 Dec", "16 Dec", "17 Dec", "18 Dec", "19 Dec", "20 Dec", "21 Dec", "22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec"];

const values = [12410, 12270, 12330, 12360, 12300, 12300, 12400, 12480, 12700, 12735, 12760, 12835];

const data = {
  labels,
  datasets: [
    {
      type: "bar" as const,
      label: "22kT Gold Rate",
      data: values,
      backgroundColor: "rgba(141, 91, 183, 0.92)",
      borderRadius: 4,
      borderSkipped: false as const,
      barThickness: 24,
    },
    {
      type: "line" as const,
      label: "Trend",
      data: values,
      borderColor: "#f64a3b",
      pointBackgroundColor: "#ffffff",
      pointBorderColor: "#f64a3b",
      pointBorderWidth: 2,
      pointRadius: 3.5,
      tension: 0.25,
      fill: false,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top" as const,
      align: "end" as const,
      labels: {
        usePointStyle: true,
        boxWidth: 8,
        color: "#4f4b59",
        filter: (item: { text: string }) => item.text === "22kT Gold Rate",
      },
    },
    tooltip: {
      backgroundColor: "rgba(31, 31, 39, 0.95)",
      titleColor: "#ffffff",
      bodyColor: "#ffffff",
      callbacks: {
        label: (context: TooltipContext) => `  ${context.parsed.y?.toLocaleString?.() || context.parsed.y || ""}`,
      },
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: "#6f6a78",
      },
    },
    y: {
      min: 12200,
      max: 12900,
      ticks: {
        stepSize: 100,
        color: "#6f6a78",
        callback: (value: string | number) => Number(value).toLocaleString(),
      },
      grid: {
        color: "rgba(130, 124, 143, 0.22)",
      },
    },
  },
};

export default function RateChart() {
  return (
    <div className={styles.chartArea}>
      <Chart type="bar" data={data} options={options} />
    </div>
  );
}
