import React, { useEffect, useState } from "react";
import axios from "axios";

function Service() {
  const [services, setServices] = useState([]);

  // ✅ Fetch data
  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/service-risk")
      .then((res) => setServices(res.data || []))
      .catch(() => {
        // fallback demo data
        setServices([
          { service: "HTTP", risk: 65 },
          { service: "FTP", risk: 85 },
          { service: "SSH", risk: 40 },
          { service: "DNS", risk: 55 },
        ]);
      });
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-container">

        <h1>🛡️ Service Risk</h1>

        <div className="box">
          {services.length === 0 ? (
            <p>No service data available.</p>
          ) : (
            <table className="service-table">
              
              <thead>
                <tr>
                  <th>Service</th>
                  <th className="risk-col">Risk (%)</th>
                </tr>
              </thead>

              <tbody>
                {services.map((s, i) => (
                  <tr key={i}>
                    <td>{s.service}</td>

                    <td className="risk-col">
                      <span
                        className="risk-badge"
                        style={{
                          background:
                            s.risk > 70
                              ? "#ef4444"
                              : s.risk > 40
                              ? "#facc15"
                              : "#22c55e",
                        }}
                      >
                        {s.risk}%
                      </span>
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

export default Service;