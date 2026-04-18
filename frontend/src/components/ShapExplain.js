import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function ShapExplain() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/shap-explain")
      .then((res) => {
        console.log("SHAP DATA:", res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.error("SHAP ERROR:", err);
      });
  }, []);

  // =============================
  // ⏳ LOADING STATE
  // =============================
  if (!data) {
    return <p style={{ color: "white" }}>Loading SHAP explanation...</p>;
  }

  const features = data.top_features || [];

  // =============================
  // 📊 DATA PREPARATION
  // =============================
  const labels = features.map((f) => f.feature || "unknown");

  const values = features.map((f) => {
    let val = f.impact;
    if (Array.isArray(val)) val = val[0];
    return Number(val) || 0;
  });

  // 🔥 COLOR LOGIC (RED = attack, GREEN = safe)
  const colors = values.map((v) =>
    v >= 0
      ? "rgba(255, 99, 132, 0.8)" // red
      : "rgba(75, 192, 192, 0.8)" // green
  );

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: "SHAP Feature Impact",
        data: values,
        backgroundColor: colors,
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    indexAxis: "y", // horizontal graph
    plugins: {
      legend: {
        display: true,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `Impact: ${context.raw}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Impact Value",
        },
      },
      y: {
        title: {
          display: true,
          text: "Features",
        },
      },
    },
  };

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        background: "#0f172a",
        borderRadius: "12px",
        color: "#fff",
      }}
    >
      <h2>🧠 SHAP AI Explanation</h2>

      <p>
        <strong>Risk Score:</strong> {data.risk || 0}%
      </p>

      {features.length === 0 ? (
        <p>No SHAP data available</p>
      ) : (
        <Bar data={chartData} options={options} />
      )}

      <p style={{ fontSize: "12px", marginTop: "10px" }}>
        🔴 Red → increases attack risk | 🟢 Green → reduces risk
      </p>
    </div>
  );
}

export default ShapExplain;