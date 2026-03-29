"use client";

import Link from "next/link";
import Image from "next/image";
import { C } from "@/lib/constants";
import Ticker from "@/components/Ticker";

const included = [
  { icon:"📋", t:"Custom Macro Plan", d:"Calculated for your stats, goals, and activity level. Adjusted weekly as you progress." },
  { icon:"📞", t:"6 Coaching Calls", d:"Bi-weekly video check-ins to review progress, adjust strategy, and stay on track." },
  { icon:"📱", t:"Daily Check-Ins", d:"Text-based daily accountability — wins celebrated, setbacks addressed, momentum maintained." },
  { icon:"🍽️", t:"Restaurant & Grocery Guide", d:"Navigate eating out and meal prep without stress or guesswork." },
  { icon:"🎯", t:"Weekly Goal Setting", d:"Every week starts with intention. Set actionable goals and be held accountable." },
  { icon:"🏁", t:"Structured Exit Plan", d:"Leave with a clear roadmap so you always know what to do next." },
];

export default function CoachingPage() {
  return (
    <div>
      <section className="r-section" style={{ minHeight:"60vh", display:"flex",
        alignItems:"flex-end", padding:"140px 56px 80px",
        background:`linear-gradient(160deg,#EDE5D8 0%,${C.bg} 55%)`,
        position:"relative", overflow:"hidden" }}>
        <Image src="/images/f34462_c73db21721d34916893f62917ddefb7d~mv2.avif"
          alt="Amber and Rachel coaching together in the gym" fill style={{ objectFit:"cover", objectPosition:"top", opacity:0.22 }}
          sizes="100vw" priority />
        <div className="r-watermark" style={{ position:"absolute", right:56, top:"50%",
          transform:"translateY(-50%)", opacity:.04,
          fontFamily:"'DM Serif Display',serif",
          fontSize:260, fontStyle:"italic",
          lineHeight:1, pointerEvents:"none", color:C.dark }}>1:1</div>
        <div style={{ maxWidth:680, position:"relative", zIndex:2 }}>
          <div className="label">Signature Program</div>
          <h1 className="r-h1" style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(64px,7vw,104px)", fontWeight:400,
            lineHeight:.88, marginTop:16, color:C.dark }}>
            1:1{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Coaching</em>
          </h1>
          <p style={{ fontSize:16, lineHeight:1.8, color:C.dim,
            marginTop:28, maxWidth:500, fontWeight:400 }}>
            A fully personalized 12-week program built around your body, your lifestyle, and your goals.
          </p>
          <div style={{ display:"flex", gap:16, marginTop:44, flexWrap:"wrap" }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>Apply Now</Link>
            <button className="btn btn-line" onClick={() =>
              document.getElementById("included")
                ?.scrollIntoView({behavior:"smooth"})}>
              What&apos;s Included
            </button>
          </div>
        </div>
      </section>

      <Ticker />

      <section id="included" className="r-section" style={{ padding:"96px 56px", background:C.bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="label">Program Details</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(48px,5vw,72px)", fontWeight:400,
            lineHeight:.92, marginTop:12, marginBottom:52, color:C.dark }}>
            What&apos;s{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Included</em>
          </h2>
          <div className="r-feature-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:3 }}>
            {included.map((it, i) => (
              <div key={i} style={{ background:C.bgAlt, padding:"44px 36px",
                border:`1px solid ${C.border}`,
                borderTop:`3px solid ${i===1 ? C.orange : "transparent"}` }}>
                <div style={{ fontSize:28, marginBottom:18 }}>{it.icon}</div>
                <h3 style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:22, fontWeight:400, marginBottom:12,
                  color:C.dark }}>{it.t}</h3>
                <p style={{ fontSize:15, lineHeight:1.8,
                  color:C.dim, fontWeight:400 }}>{it.d}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:52 }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>Apply Now — Limited Spots</Link>
          </div>
        </div>
      </section>

      <section className="r-section" style={{ background:C.orange, padding:"80px 56px",
        textAlign:"center" }}>
        <div style={{ maxWidth:680, margin:"0 auto" }}>
          <div style={{ fontSize:60, color:"rgba(250,247,240,.25)",
            fontFamily:"Georgia,serif", lineHeight:1 }}>&ldquo;</div>
          <p style={{ fontFamily:"'DM Serif Display',serif",
            fontStyle:"italic", fontSize:22, lineHeight:1.65,
            color:C.cream, marginTop:8 }}>
            The most important transformation was the mental one. I finally have a healthy relationship with food — and I&apos;m stronger than ever.
          </p>
          <div style={{ marginTop:32 }}>
            <div style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:16, color:C.cream }}>Taylor R.</div>
            <div style={{ fontSize:10, letterSpacing:".2em",
              textTransform:"uppercase",
              color:"rgba(250,247,240,.65)", marginTop:4 }}>
              1:1 Coaching Client
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="r-section" style={{ background:C.dark, padding:"88px 56px",
        textAlign:"center" }}>
        <div style={{ maxWidth:600, margin:"0 auto" }}>
          <div className="label" style={{ marginBottom:16 }}>Start Your Journey</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(36px,4vw,56px)", fontWeight:400,
            lineHeight:1, color:C.cream }}>
            Ready to{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Transform?</em>
          </h2>
          <p style={{ fontSize:15, lineHeight:1.8, color:"rgba(250,247,240,.5)",
            marginTop:20, marginBottom:40, fontWeight:400 }}>
            Spots are limited. Apply now to start your 12-week coaching experience.
          </p>
          <Link href="/contact" className="btn btn-fill"
            style={{ textDecoration:"none" }}>Apply Now</Link>
        </div>
      </section>
    </div>
  );
}
