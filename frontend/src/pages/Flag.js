import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FlagRisk.css";

function FlagRisk() {

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/api/flag-risk");
      setData(res.data || {});
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ================= AUTO REFRESH =================
  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 4000); // every 4 sec
    return () => clearInterval(interval);
  }, []);

  // ================= COLOR =================
  const getColor = (value) => {
    if (value > 15000) return "red";
    if (value > 10000) return "yellow";
    return "green";
  };

  // ================= NORMALIZE =================
  const max = Math.max(...Object.values(data || {}), 1);

  return (
    <div className="flag-container">

      <h2>🚩 Flag-Based Risk (Live)</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        Object.entries(data).map(([key, value]) => {
          const percent = (value / max) * 100;

          return (
            <div key={key} className="flag-row">

              <div className="flag-label">{key}</div>

              <div className="flag-bar">
                <div
                  className={`flag-fill ${getColor(value)}`}
                  style={{ width: `${percent}%` }}
                ></div>
              </div>

              <div className="flag-value">{value}</div>

            </div>
          );
        })
      )}

    </div>
  );
}

export default FlagRisk;