import React, { useState } from "react";
import axios from "axios";

function LiveDetect() {

  const [form, setForm] = useState({
    ip: "",
    port: "",
    protocol: "TCP",
    traffic: ""
  });

  const [result, setResult] = useState(null);
  const [logs, setLogs] = useState([]); // 🔥 NEW
  const [loading, setLoading] = useState(false);

  // ================= INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    if (!form.ip || !form.port || !form.traffic) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/live-detect",
        form
      );

      setResult(res.data);

      // 🔥 Add to logs
      setLogs((prev) => [res.data, ...prev]);

    } catch (err) {
      console.log(err);
      setResult({ error: "Failed to analyze" });
    }

    setLoading(false);
  };

  // ================= COLOR =================
  const getColor = (risk = 0) => {
    if (risk > 80) return "#dc2626";
    if (risk > 50) return "#facc15";
    return "#22c55e";
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">

        <h1>🌐 Live Network Detection</h1>

        {/* ================= FORM ================= */}
        <div className="box">
          <h3>Enter Network Details</h3>

          <div className="form-row">

            <input
              className="ip-input"
              type="text"
              name="ip"
              value={form.ip}
              placeholder="IP Address (e.g. 192.168.1.1)"
              onChange={handleChange}
            />

            <input
              className="port-input"
              type="number"
              name="port"
              value={form.port}
              placeholder="Port (e.g. 80)"
              onChange={handleChange}
            />

            <select
              className="protocol-select"
              name="protocol"
              value={form.protocol}
              onChange={handleChange}
            >
              <option value="TCP">TCP</option>
              <option value="UDP">UDP</option>
              <option value="ICMP">ICMP</option>
            </select>

            <textarea
              className="desc-box"
              name="traffic"
              value={form.traffic}
              placeholder="Traffic (scan, attack, flood)"
              onChange={handleChange}
            />

            <button
              className="analyze-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>

          </div>
        </div>

        {/* ================= RESULT ================= */}
        {result && !result.error && (
          <div
            className="box"
            style={{ borderLeft: `6px solid ${getColor(result.risk)}` }}
          >
            <h3>🔍 Analysis Result</h3>

            <p><b>IP:</b> {result.ip}</p>
            <p><b>Port:</b> {result.port}</p>
            <p><b>Protocol:</b> {result.protocol}</p>

            <hr />

            <p><b>⚠ Current Risk:</b> {result.risk ?? 0}%</p>
            <p><b>🔮 Future Risk:</b> {result.future_risk ?? result.risk ?? 0}%</p>

            <p><b>⚔ Attack Type:</b> {result.attack}</p>

            <p><b>🧠 Explanation:</b></p>
            <p style={{ color: "#94a3b8" }}>
              {result.explanation || "No explanation available"}
            </p>

            <p><b>✅ Action:</b> {result.action || result.recommendation}</p>
          </div>
        )}

        {/* ================= LOGS (NEW 🔥) ================= */}
        {logs.length > 0 && (
          <div className="box">
            <h3>📡 Live Logs</h3>

            <div style={{ maxHeight: "200px", overflowY: "auto" }}>
              {logs.map((log, i) => (
                <div
                  key={i}
                  style={{
                    padding: "6px",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    color: getColor(log.risk)
                  }}
                >
                  {log.ip} → {log.attack} ({log.risk}%)
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ERROR ================= */}
        {result?.error && (
          <div className="box">
            ❌ {result.error}
          </div>
        )}

      </div>
    </div>
  );
}

export default LiveDetect;