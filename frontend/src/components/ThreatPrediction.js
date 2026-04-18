import React from "react";

function ThreatPrediction({ currentRisk }) {

  const futureRisk = Math.min(currentRisk + 10, 100);

  const getColor = (risk) => {
    if (risk > 80) return "#ef4444";
    if (risk > 50) return "#facc15";
    return "#22c55e";
  };

  return (
    <div className="prediction-box">
      <h3>🧠 AI Threat Prediction</h3>

      <div className="risk-row">
        <div>
          <p>Current Risk</p>
          <h2 style={{ color: getColor(currentRisk) }}>
            {currentRisk}%
          </h2>
        </div>

        <div>
          <p>Future Risk</p>
          <h2 style={{ color: getColor(futureRisk) }}>
            {futureRisk}%
          </h2>
        </div>
      </div>

      <p className="prediction-text">
        {futureRisk > currentRisk
          ? "⚠ Risk increasing — potential attack escalation"
          : "✅ System stable"}
      </p>
    </div>
  );
}

export default ThreatPrediction;