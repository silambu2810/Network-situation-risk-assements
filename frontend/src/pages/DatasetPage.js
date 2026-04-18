import React, { useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function Dataset() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [column, setColumn] = useState("");
  const [explain, setExplain] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 NEW: Live Detection
  const [liveData, setLiveData] = useState([]);
  const [stats, setStats] = useState({ attack: 0, safe: 0 });

  // =============================
  // 📤 UPLOAD DATASET
  // =============================
  const upload = async () => {
    try {
      if (!file) {
        alert("Please select a file");
        return;
      }

      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        "http://127.0.0.1:5000/api/upload-dataset",
        formData
      );

      alert(res.data.message);

      await loadSummary();

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // =============================
  // 📊 LOAD SUMMARY
  // =============================
  const loadSummary = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:5000/api/dataset-summary"
      );
      setSummary(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // =============================
  // 📈 LOAD CHART
  // =============================
  const loadChart = async () => {
    if (!column) {
      alert("Please select a column");
      return;
    }

    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/api/dataset-chart?column=${column}`
      );
      setChartData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // =============================
  // 🧠 LOAD EXPLANATION
  // =============================
  const loadExplain = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:5000/api/dataset-explain"
      );
      setExplain(res.data.text);
    } catch (err) {
      console.error(err);
    }
  };

  // =============================
  // 📡 LIVE DETECTION (NEW 🔥)
  // =============================
  const startLive = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:5000/api/live-from-dataset"
      );

      setLiveData(res.data.records || []);

      setStats({
        attack: res.data.attack_count || 0,
        safe: res.data.safe_count || 0,
      });

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dataset-page">

      <h1>📂 Dataset Analyzer</h1>

      {/* ================= UPLOAD ================= */}
      <div className="dataset-controls">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <button onClick={upload} disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>

        <button onClick={loadExplain}>Explain Dataset</button>
        <button onClick={startLive}>Live Detection</button>
      </div>

      {/* ================= SUMMARY ================= */}
      {summary && (
        <div className="dataset-box">
          <h3>📊 Dataset Summary</h3>
          <p>Rows: {summary.rows}</p>
          <p>Columns: {summary.columns.length}</p>
        </div>
      )}

      {/* ================= EXPLANATION ================= */}
      {explain && (
        <div className="dataset-box dataset-explain">
          {explain}
        </div>
      )}

      {/* ================= CHART ================= */}
      {summary && (
        <div className="dataset-box">
          <select onChange={(e) => setColumn(e.target.value)}>
            <option value="">Select Column</option>
            {summary.columns.map((col, i) => (
              <option key={i} value={col}>{col}</option>
            ))}
          </select>

          <button onClick={loadChart}>Show Chart</button>
        </div>
      )}

      {chartData && chartData.labels?.length > 0 && (
        <div className="dataset-box">
          <div className="dataset-chart">
            <Bar
              data={{
                labels: chartData.labels,
                datasets: [
                  {
                    label: "Count",
                    data: chartData.values,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
              }}
            />
          </div>
        </div>
      )}

      {/* ================= LIVE DETECTION ================= */}
      {liveData.length > 0 && (
        <div className="dataset-box">
          <h3>📡 Live Detection</h3>

          <p>🚨 Attacks: {stats.attack}</p>
          <p>✅ Safe: {stats.safe}</p>

          <div style={{ maxHeight: "200px", overflow: "auto" }}>
            {liveData.slice(0, 10).map((item, i) => (
              <div key={i}>
                {item.attack} | Risk: {item.risk}%
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default Dataset;