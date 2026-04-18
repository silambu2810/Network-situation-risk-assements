import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

function Live() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get("http://127.0.0.1:5000/api/live-risk")
        .then(res => setData(res.data));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>📡 Live Attack</h2>

      <Line data={{
        labels: data.map((_, i) => i),
        datasets: [{ label: "Risk", data }]
      }} />
    </div>
  );
}

export default Live;