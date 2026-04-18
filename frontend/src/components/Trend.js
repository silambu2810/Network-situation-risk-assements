import React from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

function Trend({ data }) {

  const labels = data.labels || [];
  const values = data.values || [];

  return (
    <div>
      <h3>📈 Attack Trend</h3>

      <Line
        data={{
          labels: labels,
          datasets: [
            {
              label: "Risk %",
              data: values,
              borderColor: "#38bdf8",
              backgroundColor: "rgba(56,189,248,0.2)",
              tension: 0.4,
              fill: true
            }
          ]
        }}
      />
    </div>
  );
}

export default Trend;