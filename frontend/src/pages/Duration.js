import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function Duration() {
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/duration-risk")
      .then(res => setData(res.data || {}))
      .catch(() => setData({}));
  }, []);

  const labels = Object.keys(data || {});
  const values = Object.values(data || {});

  return (
    <div className="page">
      <h2>⏱ Duration Risk Analysis</h2>

      <Bar
        data={{
          labels,
          datasets: [{
            label: "Risk",
            data: values,
            backgroundColor: "#38bdf8"
          }]
        }}
      />
    </div>
  );
}

export default Duration;