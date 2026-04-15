"use client";

import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

import styles from "./FinancialStats.module.scss";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

interface MiniChartProps {
  labels: string[];
  values: number[];
  lineColor: string;
  fillColor: string;
}

export default function MiniChart({ labels, values, lineColor, fillColor }: MiniChartProps) {
  const data = {
    labels,
    datasets: [
      {
        data: values,
        borderColor: lineColor,
        backgroundColor: fillColor,
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        borderWidth: 2.2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: {
        display: false,
        grid: { display: false },
      },
      y: {
        display: false,
        grid: { display: false },
      },
    },
    elements: {
      line: {
        capBezierPoints: true,
      },
    },
  };

  return (
    <div className={styles.miniChartWrap}>
      <Line data={data} options={options} />
    </div>
  );
}
