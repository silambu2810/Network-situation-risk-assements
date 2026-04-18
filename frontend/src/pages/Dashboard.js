import React, { useEffect, useState } from "react";
import axios from "axios";

import { Bar, Line, Pie } from "react-chartjs-2";
import "chart.js/auto";

import RiskMeter from "../components/RiskMeter";
import Heatmap from "../components/Heatmap";
import Trend from "../components/Trend";
import AttackTimeline from "../components/AttackTimeline";
import ThreatPrediction from "../components/ThreatPrediction";
import ModelComparisonChart from "../components/ModelComparisonChart";
import ShapExplain from "../components/ShapExplain";

function Dashboard() {

  // ================= STATE =================
  const [duration, setDuration] = useState({});
  const [protocol, setProtocol] = useState({ labels: [], values: [] });
  const [live, setLive] = useState({ labels: [], values: [] });
  const [alert, setAlert] = useState({});
  const [heat, setHeat] = useState({});
  const [trend, setTrend] = useState({ labels: [], values: [] });
  const [attackType, setAttackType] = useState({});
  const [metrics, setMetrics] = useState({});
  const [logs, setLogs] = useState([]);
  const [explain, setExplain] = useState(null);
  const [chartType, setChartType] = useState("bar");

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const [
        d, p, a, h, t, at, m, lg
      ] = await Promise.all([
        axios.get("http://127.0.0.1:5000/api/duration-risk"),
        axios.get("http://127.0.0.1:5000/api/protocol-risk"),
        axios.get("http://127.0.0.1:5000/api/alerts"),
        axios.get("http://127.0.0.1:5000/api/flag-risk"),
        axios.get("http://127.0.0.1:5000/api/risk-trend"),
        axios.get("http://127.0.0.1:5000/api/attack-type"),
        axios.get("http://127.0.0.1:5000/api/model-metrics"),
        axios.get("http://127.0.0.1:5000/api/attack-logs")
      ]);

      setDuration(d.data || {});
      setProtocol(p.data || { labels: [], values: [] });
      setAlert(a.data || {});
      setHeat(h.data || {});
      setTrend(t.data || { labels: [], values: [] });
      setAttackType(at.data || {});
      setMetrics(m.data || {});
      setLogs(lg.data.logs || []);

    } catch (err) {
      console.log("API Error:", err);
    }
  };

  // ================= INIT =================
  useEffect(() => {
    fetchData();

    const refresh = setInterval(fetchData, 10000);

    const liveInterval = setInterval(() => {
      axios.get("http://127.0.0.1:5000/api/live-risk")
        .then(r => {
          setLive({
            labels: r.data.labels || [],
            values: r.data.values || []
          });
        })
        .catch(() => {
          setLive({ labels: [], values: [] });
        });
    }, 3000);

    return () => {
      clearInterval(refresh);
      clearInterval(liveInterval);
    };
  }, []);

  // ================= CLICK =================
  const handleExplain = async (index) => {
    try {
      const res = await axios.get(`http://127.0.0.1:5000/api/explain/${index}`);
      setExplain(res.data);
    } catch {
      setExplain(null);
    }
  };

  // ================= HELPERS =================
  const chartData = {
    labels: protocol.labels || [],
    datasets: [
      {
        label: "Protocol Usage",
        data: protocol.values || [],
        backgroundColor: [
          "#38bdf8",
          "#22c55e",
          "#facc15",
          "#ef4444"
        ],
      }
    ]
  };

  const getAlertColor = (risk = 0) => {
    if (risk > 70) return "#dc2626";
    if (risk > 40) return "#facc15";
    return "#22c55e";
  };

  // ================= UI =================
  return (
    <div className="dashboard">
      <div className="dashboard-container">

        <h1>🛜 Network Security Dashboard</h1>

        {/* ================= CARDS ================= */}
        <div className="cards">
          <div className="card">
            Total Records <br /><b>50,000</b>
          </div>

          <div className="card">
            Total Attacks <br />
            <b>{duration.attackCount ?? 0}</b>
          </div>

          <div className="card">
            Risk Level <br />
            <b>{alert.level ?? "N/A"}</b>
          </div>
        </div>

        {/* ================= TOP ================= */}
        <div className="grid-top">

          <div className="box">
            <RiskMeter value={alert.risk ?? 0} />
          </div>

          <div className="box">
            <h3>📊 Model Performance</h3>
            <p>Accuracy: {metrics.accuracy ?? 0}%</p>
            <p>Precision: {metrics.precision ?? 0}%</p>
            <p>Recall: {metrics.recall ?? 0}%</p>
            <p>F1 Score: {metrics.f1 ?? 0}%</p>
          </div>

          <div className="alert-box" style={{ background: getAlertColor(alert.risk) }}>
            <h3>🚨 {alert.level || "SAFE"}</h3>
            <p>Attack: {alert.attack || "Normal"}</p>
            <p>Risk: {alert.risk ?? 0}%</p>
          </div>

          <div className="box">
            <ThreatPrediction currentRisk={alert.risk ?? 0} />
          </div>

        </div>

        {/* ================= CHARTS ================= */}
        <div className="grid">

          <div className="box">
            <h3>Traffic Overview</h3>

            <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
              <option value="bar">Bar</option>
              <option value="pie">Pie</option>
              <option value="line">Line</option>
            </select>

            {chartType === "bar" && <Bar data={chartData} />}
            {chartType === "pie" && <Pie data={chartData} />}
            {chartType === "line" && <Line data={chartData} />}
          </div>

          <div className="box">
            <h3>Live Attack</h3>
            <Line
              data={{
                labels: live.labels,
                datasets: [
                  {
                    label: "Risk %",
                    data: live.values,
                    borderColor: "#22c55e",
                    backgroundColor: "rgba(34,197,94,0.2)",
                    fill: true
                  }
                ]
              }}
            />
          </div>

        </div>

        {/* ================= ANALYTICS ================= */}
        <div className="grid">
          <div className="box">
            <Trend data={trend} />
          </div>

          <div className="box">
            <Heatmap data={heat} />
          </div>
        </div>

        {/* ================= AI ================= */}
        <div className="grid">
          <ShapExplain />

          <div className="box">
            <h3>⚔️ Attack Type</h3>
            <h2>{attackType.attack ?? "Normal"}</h2>
            <p>Risk: {attackType.risk ?? 0}%</p>
          </div>
        </div>

        {/* ================= MODEL ================= */}
        <div className="grid">
          <div className="box">
            <h3>📊 Model Comparison</h3>
            <ModelComparisonChart />
          </div>
        </div>

        {/* ================= TIMELINE ================= */}
        <AttackTimeline data={trend} />

        {/* ================= LOGS ================= */}
        <div className="box">
          <h3>🛰️ Attack Logs (Click to Analyze)</h3>

          {logs && logs.length > 0 ? (
            logs.map((log, index) => (
              <div
                key={log.id || index}
                className={`log-row ${log.attack === "attack" ? "danger" : "normal"}`}
                onClick={() => handleExplain(log.id)}
              >
                <div className="log-left">
                  ⚠️ Attack #{index}
                </div>

                <div className="log-right">
                  <span className="attack-type">{log.attack.toUpperCase()}</span>
                 <br></br> <span className="risk">Risk: {log.risk}%</span>
                </div>
              </div>
            ))
          ) : (
            <p className="no-data">No logs available</p>
          )}
        </div>

        {/* ================= POPUP ================= */}
        {explain && (
          <>
            {/* Overlay */}
            <div
              className="overlay"
              onClick={() => setExplain(null)}
            />

            {/* Modal */}
            <div className="modal">
              <h2>🧠 Attack Analysis</h2>

              <p><b>Attack:</b> {explain.attack}</p>
              <p><b>Risk:</b> {explain.risk}%</p>

              <h4>Top Features:</h4>
              <ul>
                {(explain.top_features || []).map((f, i) => (
                  <li key={i}>
                    {f.feature}: {Number(f.impact).toFixed(2)}
                  </li>
                ))}
              </ul>

              <button onClick={() => setExplain(null)}>Close</button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Dashboard;