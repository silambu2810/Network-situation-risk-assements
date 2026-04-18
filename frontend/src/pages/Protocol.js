import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Chart } from "chart.js";
import "chart.js/auto";

// ✅ register plugin
Chart.register(ChartDataLabels);

function Protocol() {
  const [data, setData] = useState({ labels: [], values: [] });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/protocol-risk")
      .then((res) =>
        setData(res.data || { labels: [], values: [] })
      )
      .catch(() =>
        setData({
          labels: ["TCP", "UDP", "ICMP"],
          values: [80, 55, 40],
        })
      );
  }, []);

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        data: data.values,
        backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },

      // 🔥 SHOW LABEL + VALUE
      datalabels: {
        color: "#fff",
        font: {
          weight: "bold",
          size: 14,
        },
        formatter: (value, context) => {
          const label = context.chart.data.labels[context.dataIndex];
          return `${label}\n${value}%`;
        },
      },
    },
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">

        <h1>🌐 Protocol Risk</h1>

        <div className="box">
          <div style={{ height: "350px" }}>
            <Pie data={chartData} options={options} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Protocol;