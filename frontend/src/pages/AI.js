import React, { useEffect, useState } from "react";
import axios from "axios";

function AI() {
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/shap-explain")
      .then(res => setData(res.data || {}))
      .catch(() => setData({}));
  }, []);

  return (
    <div className="page">
      <h2>🧠 AI Recommendation</h2>

      <p>Risk: {data.risk ?? 0}%</p>

      <ul>
        {data.top_features?.map((f, i) => (
          <li key={i}>
            {f.feature}: {Number(f.impact).toFixed(3)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AI;