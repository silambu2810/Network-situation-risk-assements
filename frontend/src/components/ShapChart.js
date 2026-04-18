import React from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function ShapChart({ data }) {

  if (!data || !data.top_features) {
    return <p>No SHAP data</p>;
  }

  const labels = data.top_features.map(f => f.feature);
  const values = data.top_features.map(f => f.impact);

  return (
    <div>
      <h3>🧠 SHAP Feature Impact</h3>

      <Bar
        data={{
          labels: labels,
          datasets: [
            {
              label: "Impact",
              data: values,
              backgroundColor: values.map(v =>
                v > 0 ? "#22c55e" : "#ef4444"
              )
            }
          ]
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false }
          }
        }}
      />
    </div>
  );
}

export default ShapChart;