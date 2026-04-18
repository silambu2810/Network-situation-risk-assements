import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Alerts.css";

function AlertsPage() {

  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH =================
  const fetchAlerts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/api/alerts");

      // Convert single alert → list
      const newAlert = {
        id: Date.now(),
        ...res.data
      };

      setAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // keep last 10

    } catch (err) {
      console.log("Alert error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ================= AUTO REFRESH =================
  useEffect(() => {
    fetchAlerts();

    const interval = setInterval(fetchAlerts, 5000); // every 5 sec

    return () => clearInterval(interval);
  }, []);

  // ================= COLOR =================
  const getColor = (risk) => {
    if (risk > 70) return "high";
    if (risk > 40) return "medium";
    return "safe";
  };

  // ================= UI =================
  return (
    <div className="alerts-container">

      <h1>🚨 SOC Alerts (Live)</h1>

      {loading ? (
        <p>⚡ Loading alerts...</p>
      ) : alerts.length === 0 ? (
        <p>No alerts</p>
      ) : (
        alerts.map(alert => (
          <div key={alert.id} className={`alert-card ${getColor(alert.risk)}`}>

            <div className="alert-header">
              <h3>{alert.level} ALERT</h3>
              <span className="pulse"></span>
            </div>

            <p><b>Risk:</b> {alert.risk}%</p>
            <p><b>Attack:</b> {alert.attack}</p>

            <p className="action">
              {alert.risk > 70
                ? "🚫 Block traffic immediately"
                : alert.risk > 40
                ? "⚠️ Monitor traffic"
                : "✅ Normal activity"}
            </p>

          </div>
        ))
      )}

    </div>
  );
}

export default AlertsPage;