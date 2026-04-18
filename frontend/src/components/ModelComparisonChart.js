import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import axios from "axios";

function ModelComparisonChart() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchComparison();
  }, []);

  const fetchComparison = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/api/model-comparison");

      if (!res.data.models || res.data.models.length === 0) {
        console.warn("No model comparison data found");
        return;
      }

      setChartData({
        labels: res.data.models,
        datasets: [
          {
            label: "Accuracy",
            data: res.data.accuracy,
            backgroundColor: "rgba(0, 255, 150, 0.6)"
          },
          {
            label: "Precision",
            data: res.data.precision,
            backgroundColor: "rgba(0, 200, 255, 0.6)"
          },
          {
            label: "Recall",
            data: res.data.recall,
            backgroundColor: "rgba(255, 200, 0, 0.6)"
          },
          {
            label: "F1 Score",
            data: res.data.f1,
            backgroundColor: "rgba(255, 80, 80, 0.6)"
          }
        ]
      });

    } catch (err) {
      console.error("Model Comparison Error:", err);
    }
  };

  return (
    <div style={{ height: "350px" }}>
      {chartData ? (
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                labels: {
                  color: "white"
                }
              }
            },
            scales: {
              x: {
                ticks: {
                  color: "white"
                },
                grid: {
                  color: "rgba(255,255,255,0.1)"
                }
              },
              y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                  color: "white"
                },
                grid: {
                  color: "rgba(255,255,255,0.1)"
                }
              }
            }
          }}
        />
      ) : (
        <p style={{ color: "white" }}>Loading model comparison...</p>
      )}
    </div>
  );
}

export default ModelComparisonChart;