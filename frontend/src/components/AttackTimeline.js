import React from "react";

function AttackTimeline({ data }) {

  // ✅ HANDLE BOTH FORMATS
  let labels = [];
  let values = [];

  if (data?.labels && data?.values) {
    // Case 1: { labels: [], values: [] }
    labels = data.labels;
    values = data.values;
  } else if (typeof data === "object") {
    // Case 2: {0: 45, 1: 60, 2: 80}
    labels = Object.keys(data);
    values = Object.values(data);
  }

  return (
    <div className="timeline-box">
      <h3>⚔️ Attack Timeline</h3>

      <div className="timeline">

        {labels.length === 0 && <p>No timeline data</p>}

        {labels.map((label, i) => {

          const risk = Number(values[i]) || 0; // ✅ SAFE FIX

          let event = "✅ Normal Traffic";
          if (risk > 80) event = "🚨 DoS Attack";
          else if (risk > 60) event = "⚠ Suspicious Traffic";

          return (
            <div key={i} className="timeline-item">

              <div className="timeline-dot" />

              <div className="timeline-content">
                <p><b>T-{label}</b></p>
                <p>{event}</p>
                <span>Risk: {risk}%</span>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default AttackTimeline;