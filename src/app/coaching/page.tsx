"use client";

import Link from "next/link";
import Image from "next/image";
import { C } from "@/lib/constants";
import Ticker from "@/components/Ticker";

const included = [
  { icon:"🥗", t:"Custom Macros & Nutrition", d:"Your macros are tailored to your body, lifestyle, and goals — and evolve as you do. Not into tracking? We'll find an approach that works for you." },
  { icon:"🏋️", t:"Custom Workout Plan", d:"Built for your goals — fat loss, strength, or body recomposition. Each 6-week phase comes with video demos, progress tracking, and adjustments based on your check-ins." },
  { icon:"📋", t:"Weekly Check-Ins & Feedback", d:"Submit weekly progress photos, weigh-ins, and a check-in form. You'll receive detailed feedback via Zoom, voice memo, or written response — whatever works best for you." },
  { icon:"📱", t:"Trainerize App Access", d:"Your all-in-one hub for workouts, macros, goal tracking, and MyFitnessPal sync. Log weights, reps, and progress so your plan stays perfectly dialed in." },
  { icon:"💬", t:"Coaching Messaging Support", d:"Have a question? Need a push? We're here for accountability, motivation, and expert guidance whenever you need it." },
  { icon:"🎯", t:"Sustainable Results", d:"This isn't just a plan — it's a coaching experience built around education and lasting lifestyle change. You'll leave stronger, confident, and in control for life." },
];

const rightForYou = [
  "You're sick of not achieving your goals",
  "You've tried fad diets or quick fixes that never stuck",
  "You feel overwhelmed by conflicting health and fitness information",
  "You need accountability to stay consistent",
  "You want help with nutrition, workouts, or both",
  "You want to build habits that last for life — not just 12 weeks",
];

const tiers = [
  { name:"Month to Month", desc:"Flexible coaching with no long-term commitment. Perfect for getting started.", note:"Everything in What's Included. Cancel anytime." },
  { name:"6 Month Plan", desc:"Commit to real change with 6 months of dedicated coaching and support.", note:"Everything in What's Included. Best for building lasting habits.", popular:true },
  { name:"12 Month Plan", desc:"The complete transformation experience. Maximum results, maximum support.", note:"Everything in What's Included. Best value for long-term success." },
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
            A fully personalized coaching program built around your body, your lifestyle, and your goals.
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

      {/* ── COACHING IS RIGHT FOR YOU IF ── */}
      <section className="r-section" style={{ padding:"96px 56px", background:C.bg }}>
        <div style={{ maxWidth:900, margin:"0 auto" }}>
          <div className="label">Is This You?</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(36px,5vw,60px)", fontWeight:400,
            lineHeight:.92, marginTop:12, marginBottom:48, color:C.dark }}>
            Coaching Is Right For You{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>If...</em>
          </h2>
          <div className="r-grid-2" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"18px 48px" }}>
            {rightForYou.map(item => (
              <div key={item} style={{ display:"flex", alignItems:"flex-start", gap:14 }}>
                <div style={{ width:8, height:8, borderRadius:"50%",
                  background:C.orange, marginTop:7, flexShrink:0 }} />
                <p style={{ fontSize:15, lineHeight:1.7, color:C.dim, fontWeight:400 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section id="included" className="r-section" style={{ padding:"96px 56px", background:C.bgAlt }}>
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
              <div key={i} style={{ background:C.bg, padding:"44px 36px",
                border:`1px solid ${C.border}` }}>
                <div style={{ fontSize:28, marginBottom:18 }}>{it.icon}</div>
                <h3 style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:22, fontWeight:400, marginBottom:12,
                  color:C.dark }}>{it.t}</h3>
                <p style={{ fontSize:15, lineHeight:1.8,
                  color:C.dim, fontWeight:400 }}>{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLAN TIERS ── */}
      <section className="r-section" style={{ padding:"96px 56px", background:C.bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div className="label">Choose Your Plan</div>
            <h2 style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:"clamp(36px,5vw,60px)", fontWeight:400,
              lineHeight:.92, marginTop:12, color:C.dark }}>
              Coaching{" "}
              <em style={{ fontStyle:"italic", color:C.orange }}>Plans</em>
            </h2>
          </div>
          <div className="r-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:3 }}>
            {tiers.map((t, i) => (
              <div key={i} style={{
                background: t.popular ? C.orange : C.bgAlt,
                padding:"52px 40px",
                border: t.popular ? "none" : `1px solid ${C.border}`,
                display:"flex", flexDirection:"column",
                position:"relative" }}>
                {t.popular && (
                  <div style={{ position:"absolute", top:0, left:0, right:0,
                    textAlign:"center", padding:"8px 0",
                    background:"rgba(0,0,0,.12)",
                    fontSize:9, letterSpacing:".22em", textTransform:"uppercase",
                    color:C.cream }}>Most Popular</div>
                )}
                <h3 style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:28, fontWeight:400, marginBottom:16, marginTop: t.popular ? 20 : 0,
                  color: t.popular ? C.cream : C.dark }}>{t.name}</h3>
                <p style={{ fontSize:15, lineHeight:1.8, marginBottom:24,
                  color: t.popular ? "rgba(250,247,240,.8)" : C.dim, fontWeight:400 }}>{t.desc}</p>
                <p style={{ fontSize:12, lineHeight:1.7, marginBottom:36,
                  color: t.popular ? "rgba(250,247,240,.6)" : C.dimmer, fontWeight:400,
                  borderTop:`1px solid ${t.popular ? "rgba(250,247,240,.2)" : C.border}`,
                  paddingTop:20 }}>{t.note}</p>
                <div style={{ marginTop:"auto" }}>
                  <Link href="/contact"
                    className={`btn ${t.popular ? "btn-line-inv" : "btn-fill"}`}
                    style={{ textDecoration:"none", width:"100%", textAlign:"center" }}>
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL BANNER ── */}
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
            Spots are limited. Apply now to start your coaching experience.
          </p>
          <Link href="/contact" className="btn btn-fill"
            style={{ textDecoration:"none" }}>Apply Now</Link>
        </div>
      </section>
    </div>
  );
}
