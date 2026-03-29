"use client";

import { C } from "@/lib/constants";

export default function Ticker() {
  const t = [
    "Consistency · Progress · Results",
    "Custom Macros · Personalized Coaching",
    "Workout Programs · Habit Building",
    "No Restrictions · Just Balance",
  ].join("     ——     ");

  return (
    <div style={{ background:C.orange, overflow:"hidden", padding:"9px 0" }}
      role="marquee" aria-label="Brand values">
      <div style={{ display:"inline-block", whiteSpace:"nowrap",
        animation:"tick 32s linear infinite" }}>
        {[t, t, t].map((s, i) => (
          <span key={i} style={{ fontSize:10, fontWeight:500,
            letterSpacing:".2em", textTransform:"uppercase",
            color:C.cream, marginRight:80, opacity:.92 }}>{s}</span>
        ))}
      </div>
    </div>
  );
}
