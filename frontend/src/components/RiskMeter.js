import React from "react";
import GaugeChart from "react-gauge-chart";

function RiskMeter({ value }) {

  return (
    <div>
      <h3>Risk Meter</h3>

      <GaugeChart
        id="gauge-chart"
        nrOfLevels={3}
        percent={value / 100}
        colors={["#22c55e", "#facc15", "#ef4444"]}
        arcWidth={0.3}
        textColor="#fff"
      />

      <p style={{ textAlign: "center" }}>{value}% Risk</p>
    </div>
  );
}

export default RiskMeter;