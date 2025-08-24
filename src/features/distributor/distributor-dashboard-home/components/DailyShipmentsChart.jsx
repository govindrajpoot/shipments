import React from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DailyShipmentsChart = () => {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "This Week",
        data: [12, 19, 7, 15, 10, 6, 14],
        backgroundColor: "#27548A",
        borderRadius: 4,
      },
      {
        label: "Last Week",
        data: [10, 15, 6, 12, 9, 5, 11],
        backgroundColor: "#A3C2F1",
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          font: {
            family: "Poppins",
            size: 12,
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: "Poppins",
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          display: false,
        },
        ticks: {
          stepSize: 5,
          font: {
            family: "Poppins",
          },
        },
      },
    },
  };

  return (
    <div className="bg-white p-20 border-shadow rounded-2">
      <div className="mb-20">
        <h5>Daily Shipments</h5>
        <p className="m-0 fs-14 text-grey-12">Shipments processed by day</p>
      </div>

      <Bar data={data} options={options} />
    </div>
  );
};

export default DailyShipmentsChart;
