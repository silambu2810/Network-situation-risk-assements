import React, { useEffect, useState } from "react";
import axios from "axios";

function Blocked() {
  const [blocked, setBlocked] = useState([]);

  // ✅ Fetch blocked IPs
  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/blocked")
      .then((res) => setBlocked(res.data || []))
      .catch(() => {
        // fallback demo data (if API fails)
        setBlocked([
          { ip: "192.168.1.1", protocol: "TCP", risk: 90 },
          { ip: "10.0.0.5", protocol: "UDP", risk: 70 },
        ]);
      });
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-container">

        <h1>🚫 Blocked IPs</h1>

        <div className="box">
          {blocked.length === 0 ? (
            <p>No blocked IPs found.</p>
          ) : (
            <table className="blocked-table">
              <thead>
                <tr>
                  <th>IP Address</th>
                  <th>Protocol</th>
                  <th>Risk</th>
                </tr>
              </thead>

              <tbody>
                {blocked.map((item, i) => (
                  <tr key={i}>
                    <td>{item.ip}</td>
                    <td>{item.protocol}</td>

                    {/* 🔥 Risk Color */}
                    <td
                      style={{
                        color:
                          item.risk > 70
                            ? "#ef4444"
                            : item.risk > 40
                            ? "#facc15"
                            : "#22c55e",
                        fontWeight: "bold",
                      }}
                    >
                      {item.risk}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

export default Blocked;