import React from "react";

function Heatmap({ data }) {

  return (
    <div>
      <h3>Protocol vs Flag Heatmap</h3>

      <div className="heatmap">
        {Object.entries(data).map(([key, value], i) => (
          <div
            key={i}
            className="heat-box"
            style={{
              background: `rgba(255,0,0,${value / 100})`
            }}
          >
            {value}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Heatmap;