"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { C } from "@/lib/constants";
import Ticker from "@/components/Ticker";

const services = [
  { tag:"Signature",  title:"1:1\nCoaching",
    sub:"Full 12-week program. Daily check-ins, custom macro splits, and coaching calls tailored to your life.",
    page:"/coaching", bg:"#FFFFFF" },
  { tag:"À La Carte", title:"Independent\nPlans",
    sub:"Custom macro counts, meal plans, and workout programs — built for you, no ongoing commitment.",
    page:"/plans", bg:C.orange },
  { tag:"Training",   title:"Workout\nPrograms",
    sub:"Training built around your schedule, equipment, and performance goals.",
    page:"/plans", bg:"#FFFFFF" },
];

const clientResults = [
  { quote:"Coach Amber is the real deal. She's in your corner every single day. I went from not knowing what a macro was to hitting my goals consistently every week. The accountability alone is worth it.",
    name:"Brianna T.", program:"1:1 Coaching",
    photo:"/images/progress photos (5)_edited.avif" },
  { quote:"I've tried every diet out there. This is the first time I've actually learned how to eat — not just for right now but for the rest of my life. I feel stronger and more confident than I ever have.",
    name:"Megan R.", program:"Custom Macros + Coaching",
    photo:"/images/progress photos (7).avif" },
  { quote:"The check-ins kept me going when I wanted to quit. Knowing someone was tracking my progress and genuinely cared made all the difference. Down 18 lbs and finally feeling like myself again.",
    name:"Chris L.", program:"1:1 Coaching",
    photo:"/images/progress photos (35)_edited.avif" },
];

const faqs = [
  { q:"What is macro tracking and how does it work?", a:"Macros are the three core nutrients — protein, carbs, and fat. Tracking means hitting a daily personalized target for each. No foods are off-limits, just balanced." },
  { q:"What's the difference between 1:1 Coaching and an Independent Plan?", a:"1:1 Coaching is a full 12-week program with daily check-ins and coaching calls. Independent Plans are one-time custom deliverables — no ongoing commitment required." },
  { q:"How long is the coaching program?", a:"12 weeks. Enough time to build real habits, see meaningful results, and develop the knowledge to maintain your progress independently." },
  { q:"Do I have to give up foods I love?", a:"Absolutely not. We use flexible dieting — if it fits your macros, it fits your plan. The goal is balance, not restriction." },
  { q:"What results can I expect?", a:"Most clients see measurable changes in 4–6 weeks alongside improved energy, better sleep, and a healthier relationship with food." },
  { q:"How do I know which plan is right for me?", a:"Fill out our 'Where Do I Start?' form and we'll guide you to the right option based on your goals and lifestyle." },
];

export default function Home() {
  const [faq, setFaq] = useState<number | null>(null);

  return (
    <div>

      {/* ── HERO ── */}
      <section className="r-hero" style={{ minHeight:"100vh", display:"grid",
        gridTemplateColumns:"1fr 1fr", background:C.bg }}>

        <div className="r-hero-text" style={{ display:"flex", flexDirection:"column",
          justifyContent:"center", padding:"140px 60px 80px 56px",
          position:"relative", zIndex:2 }}>

          <div className="label au"
            style={{ animationDelay:".1s", opacity:0 }}>
            Personalized Coaching · Custom Macros
          </div>

          <div className="au" style={{ animationDelay:".2s", opacity:0,
            marginTop:24 }}>
            <h1 className="r-h1" style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:"clamp(64px,7.5vw,108px)",
              lineHeight:.9, fontWeight:400, letterSpacing:"-.01em",
              color:C.dark }}>
              Build<br />
              <em style={{ fontStyle:"italic", color:C.orange }}>Better</em><br />
              Fitness
            </h1>
          </div>

          <p className="au" style={{ animationDelay:".35s", opacity:0,
            fontSize:16, color:C.dim, lineHeight:1.7,
            maxWidth:400, marginTop:28,
            fontFamily:"'DM Sans',sans-serif", fontWeight:400 }}>
            Achieve your goals without limits — through sustainable habits, custom macros, and real coaching.
          </p>

          <div className="au" style={{ display:"flex", gap:14,
            marginTop:44, animationDelay:".5s", opacity:0, flexWrap:"wrap" }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>
              Apply Now
            </Link>
            <Link href="/plans" className="btn btn-line"
              style={{ textDecoration:"none" }}>
              Find My Plan
            </Link>
          </div>

          <div className="au r-stats" style={{ display:"flex", gap:52, marginTop:72,
            paddingTop:36, borderTop:`1px solid ${C.border}`,
            animationDelay:".65s", opacity:0 }}>
            {[["200+","Clients Coached"],["12wk","Program Length"],
              ["100%","Personalized"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:36, color:C.orange, lineHeight:1 }}>{n}</div>
                <div style={{ fontSize:10, letterSpacing:".15em",
                  textTransform:"uppercase", color:C.dimmer,
                  marginTop:3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="r-hero-img" style={{ position:"relative", overflow:"hidden" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
            gridTemplateRows:"1fr 1fr", height:"100%", gap:3 }}>
            {[
              { bg:"#EAE0D0", label:"Coaching", alt:"Amber and Rachel outdoors with kettlebell", src:"/images/f34462_6df6018e1d2e4777961877052e554cc4~mv2.avif" },
              { bg:"#D8E8D0", label:"Nutrition", alt:"Coaches with gym equipment and dumbbells", src:"/images/f34462_24b6c01e37c24a45927fa8e832c40ad8~mv2.avif" },
              { bg:"#D0D8E8", label:"Results",   alt:"Amber and Rachel seated together in studio", src:"/images/f34462_2756aa59710d4a648efa1b372fe64f28~mv2.avif" },
              { bg:"#E8D8D0", label:"Balance",   alt:"Coaches training together with kettlebell", src:"/images/f34462_7b8cdfd986e648e2be698042ca7a06ba~mv2.avif" },
            ].map((cell, i) => (
              <div key={i} style={{ background:cell.bg, position:"relative",
                overflow:"hidden" }}>
                <Image src={cell.src} alt={cell.alt} fill
                  style={{ objectFit:"cover", objectPosition:"top" }} sizes="(max-width:768px) 50vw, 25vw" />
                <div style={{ position:"absolute",
                  ...(i<2?{top:16}:{bottom:16}),
                  ...(i%2===0?{left:16}:{right:16}),
                  fontSize:9, letterSpacing:".22em",
                  textTransform:"uppercase", color:"rgba(255,255,255,.7)",
                  zIndex:1, textShadow:"0 1px 3px rgba(0,0,0,.3)" }}>
                  {cell.label}
                </div>
              </div>
            ))}
          </div>
          <div style={{ position:"absolute", inset:0,
            background:"linear-gradient(to right,rgba(250,247,240,.35),transparent 40%)"
          }}/>
        </div>
      </section>

      <Ticker />

      {/* ── LET'S WORK TOGETHER ── */}
      <section className="r-section" style={{ padding:"112px 56px", background:C.bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between",
            alignItems:"flex-end", marginBottom:60, flexWrap:"wrap", gap:24 }}>
            <div>
              <div className="label">Let&apos;s Work</div>
              <h2 style={{ fontFamily:"'DM Serif Display',serif",
                fontSize:"clamp(42px,5.5vw,80px)",
                fontWeight:400, lineHeight:.92, marginTop:12, color:C.dark }}>
                Together
              </h2>
            </div>
            <p style={{ fontSize:14, color:C.dim, maxWidth:360,
              lineHeight:1.8, fontWeight:400 }}>
              Whether you want full coaching, a custom plan, or a workout program — we have exactly what you need.
            </p>
          </div>

          <div className="r-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:3 }}>
            {services.map((s, i) => (
              <Link key={i} href={s.page} className="card"
                style={{ background:s.bg, padding:"56px 44px",
                  border:`1px solid ${C.border}`,
                  borderBottom:`3px solid ${i===1 ? "rgba(250,247,240,.4)" : C.orange}`,
                  position:"relative", overflow:"hidden",
                  textDecoration:"none", color:"inherit" }}>
                <div style={{ position:"absolute", top:-40, right:-40,
                  width:140, height:140, borderRadius:"50%",
                  background: i===1 ? "rgba(250,247,240,.1)" : "rgba(232,120,74,.05)" }}/>
                <div className="label" style={{ marginBottom:18,
                  color: i===1 ? "rgba(250,247,240,.7)" : C.orange }}>
                  {s.tag} — More Info
                </div>
                <h3 style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:"clamp(28px,3vw,40px)", fontWeight:400, lineHeight:1.05,
                  marginBottom:18, whiteSpace:"pre-line",
                  color: i===1 ? C.cream : C.dark }}>{s.title}</h3>
                <p style={{ fontSize:15, lineHeight:1.8,
                  color: i===1 ? "rgba(250,247,240,.75)" : C.dim }}>{s.sub}</p>
                <div style={{ marginTop:36, fontSize:10,
                  letterSpacing:".2em", textTransform:"uppercase",
                  color: i===1 ? C.cream : C.orange,
                  borderBottom:`1px solid ${i===1 ? "rgba(250,247,240,.4)" : C.orange}`,
                  display:"inline-block", paddingBottom:2 }}>
                  Explore →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="r-section" style={{ padding:"104px 56px", background:C.bg }}>
        <div style={{ maxWidth:960, margin:"0 auto", textAlign:"center" }}>
          <div className="label">The Process</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(36px,5vw,72px)", fontWeight:400,
            lineHeight:.92, marginTop:12, marginBottom:64, color:C.dark }}>
            How It{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Works</em>
          </h2>
          <div className="r-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:48 }}>
            {[
              { step:"01", title:"Fill Out the Form", desc:"Tell us about your goals and lifestyle." },
              { step:"02", title:"We Build Your Plan", desc:"A custom program built specifically for you." },
              { step:"03", title:"Start Seeing Results", desc:"Real coaching, real accountability, real results." },
            ].map(s => (
              <div key={s.step} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:56, color:C.orange, lineHeight:1,
                  marginBottom:20 }}>{s.step}</div>
                <h3 style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:22, fontWeight:400, color:C.dark,
                  marginBottom:12 }}>{s.title}</h3>
                <p style={{ fontSize:15, lineHeight:1.8, color:C.dim,
                  fontWeight:400 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHERE DO I START ── */}
      <section id="start-form" className="r-section"
        style={{ background:C.bgAlt, padding:"96px 56px" }}>
        <div style={{ maxWidth:820, margin:"0 auto", textAlign:"center" }}>
          <div className="label">Not Sure Where to Start?</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(36px,5vw,72px)", fontWeight:400,
            lineHeight:.92, marginTop:14, color:C.dark }}>
            Where Do I{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Start?</em>
          </h2>
          <p style={{ fontSize:15, color:C.dim, marginTop:20,
            lineHeight:1.9, maxWidth:520, margin:"20px auto 0",
            fontWeight:400 }}>
            Fill this out and we&apos;ll tell you exactly which plan fits your goals, schedule, and budget.
          </p>
          <div className="r-start-grid" style={{ marginTop:48, display:"grid",
            gridTemplateColumns:"1fr 1fr", gap:3, textAlign:"left" }}>
            {["What are your primary goals?","Current activity level?",
              "Any dietary restrictions?","How much time do you have?"].map(q => (
              <div key={q} style={{ background:C.bg,
                border:`1px solid ${C.border}`, padding:"22px 26px" }}>
                <div style={{ fontSize:10, letterSpacing:".18em",
                  textTransform:"uppercase", color:C.dimmer }}>{q}</div>
                <div style={{ height:1, background:C.border,
                  marginTop:14 }}/>
              </div>
            ))}
          </div>
          <div style={{ marginTop:40 }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>
              Start the Form
            </Link>
          </div>
        </div>
      </section>

      {/* ── 1:1 COACHING PREVIEW ── */}
      <section className="r-section" style={{ padding:"112px 56px", background:C.bg }}>
        <div className="r-grid-2" style={{ maxWidth:1200, margin:"0 auto",
          display:"grid", gridTemplateColumns:"1fr 1fr",
          gap:80, alignItems:"center" }}>
          <div>
            <div className="label">Signature Program</div>
            <h2 style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:"clamp(42px,5.5vw,80px)",
              fontWeight:400, lineHeight:.9, marginTop:14, color:C.dark }}>
              1:1{" "}
              <em style={{ fontStyle:"italic", color:C.orange }}>Coaching</em>
            </h2>
            <div className="rule"/>
            <p style={{ fontSize:14, lineHeight:1.9, color:C.dim,
              marginBottom:36, fontWeight:400 }}>
              A fully personalized 12-week coaching experience. No cookie-cutter plans — just real, sustainable results built around your body and your lifestyle.
            </p>
            <div className="r-feature-grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
              gap:"10px 28px" }}>
              {["12 Weeks Long","6 Coaching Calls","Custom Macro Splits",
                "Weekly Adjustments","Daily Check-Ins","Weekly Goal Setting",
                "Restaurant & Grocery Guide","Structured Exit Plan"].map(it => (
                <div key={it} style={{ display:"flex", alignItems:"center",
                  gap:9, fontSize:12, color:C.dim }}>
                  <div style={{ width:4, height:4, borderRadius:"50%",
                    background:C.orange, flexShrink:0 }}/>{it}
                </div>
              ))}
            </div>
            <div style={{ marginTop:48 }}>
              <Link href="/contact" className="btn btn-fill"
                style={{ textDecoration:"none" }}>Apply Now</Link>
            </div>
          </div>

          <div style={{ position:"relative" }}>
            <div style={{ aspectRatio:"5/6",
              border:`1px solid ${C.border}`, overflow:"hidden",
              position:"relative" }}>
              <Image src="/images/f34462_96dd8c1dd500494fb3c1f0cd2f08bbf4~mv2.avif"
                alt="Amber and Rachel coaching at the squat rack" fill style={{ objectFit:"cover", objectPosition:"top" }}
                sizes="(max-width:768px) 100vw, 50vw" />
            </div>
            <div style={{ position:"absolute", bottom:-20, right:-20,
              background:C.orange, padding:"20px 28px" }}>
              <div style={{ fontFamily:"'DM Serif Display',serif",
                fontSize:36, color:C.cream, lineHeight:1 }}>12wk</div>
              <div style={{ fontSize:9, letterSpacing:".2em",
                textTransform:"uppercase", color:"rgba(250,247,240,.8)",
                marginTop:2 }}>Program</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENT RESULTS ── */}
      <section className="r-section" style={{ background:"#F5F0E6", padding:"112px 56px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:72 }}>
            <div className="label">What Our Clients Say</div>
            <h2 style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:"clamp(36px,5vw,72px)",
              fontWeight:400, lineHeight:.92, marginTop:12, color:C.dark }}>
              Client{" "}
              <em style={{ fontStyle:"italic", color:C.orange }}>Results</em>
            </h2>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:48 }}>
            {clientResults.map((r, i) => (
              <div key={i} className="r-grid-2" style={{ display:"grid",
                gridTemplateColumns: i % 2 === 0 ? "3fr 2fr" : "2fr 3fr",
                gap:0, alignItems:"stretch",
                background:C.bg, border:`1px solid ${C.border}`,
                overflow:"hidden" }}>
                {/* Photo column */}
                <div className="r-result-photo" style={{ position:"relative", minHeight:560,
                  background:C.bgAlt, order: i % 2 === 0 ? 0 : 1,
                  padding:12 }}>
                  <Image src={r.photo} alt={`${r.name} before and after transformation`}
                    fill style={{ objectFit:"contain", objectPosition:"center",
                      padding:12 }}
                    sizes="(max-width:768px) 100vw, 60vw" />
                  <span style={{ position:"absolute", bottom:16, left:16,
                    fontSize:9, letterSpacing:".2em", textTransform:"uppercase",
                    color:C.orange, background:"rgba(250,247,240,.9)",
                    padding:"4px 10px", zIndex:1 }}>Before</span>
                  <span style={{ position:"absolute", bottom:16, right:16,
                    fontSize:9, letterSpacing:".2em", textTransform:"uppercase",
                    color:C.orange, background:"rgba(250,247,240,.9)",
                    padding:"4px 10px", zIndex:1 }}>After</span>
                </div>

                {/* Testimonial column */}
                <div style={{ padding:"52px 48px", display:"flex",
                  flexDirection:"column", justifyContent:"center",
                  order: i % 2 === 0 ? 1 : 0 }}>
                  <div style={{ fontSize:52, lineHeight:1, marginBottom:16,
                    fontFamily:"Georgia,serif", color:"rgba(232,120,74,.2)" }}>
                    &ldquo;
                  </div>
                  <p style={{ fontSize:15, lineHeight:1.85, marginBottom:32,
                    fontWeight:400, color:C.dim }}>{r.quote}</p>
                  <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:20 }}>
                    <div style={{ fontFamily:"'DM Serif Display',serif",
                      fontSize:16, color:C.dark }}>{r.name}</div>
                    <div style={{ fontSize:10, letterSpacing:".18em",
                      textTransform:"uppercase", marginTop:4,
                      color:C.orange }}>{r.program}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:"center", marginTop:64 }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>Apply Now</Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="r-section" style={{ padding:"104px 56px", background:C.bg }}>
        <div style={{ maxWidth:820, margin:"0 auto" }}>
          <div style={{ marginBottom:56 }}>
            <div className="label">Common Questions</div>
            <h2 style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:"clamp(36px,5vw,72px)",
              fontWeight:400, lineHeight:.92, marginTop:12, color:C.dark }}>
              Frequently{" "}
              <em style={{ fontStyle:"italic", color:C.orange }}>Asked</em>
            </h2>
          </div>
          {faqs.map((item, i) => (
            <div key={i} className="faq-row">
              <button className="faq-q"
                onClick={() => setFaq(faq===i ? null : i)}
                aria-expanded={faq===i}>
                <span style={{ fontSize:14, fontWeight:400,
                  color:C.dark, maxWidth:"85%",
                  textAlign:"left" }}>{item.q}</span>
                <span style={{ color:C.orange, fontSize:22,
                  fontWeight:300, flexShrink:0,
                  transition:"transform .3s",
                  transform: faq===i?"rotate(45deg)":"none",
                  display:"inline-block" }}>+</span>
              </button>
              {faq===i && (
                <div className="ai" style={{ paddingBottom:22, fontSize:15,
                  lineHeight:1.9, color:C.dim, maxWidth:"85%",
                  fontWeight:400 }}>{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="r-section" style={{ background:C.bgDeep,
        padding:"80px 56px", textAlign:"center" }}>
        <div className="label">Stay Connected</div>
        <h2 style={{ fontFamily:"'DM Serif Display',serif",
          fontSize:"clamp(32px,4.5vw,60px)",
          fontWeight:400, lineHeight:1, marginTop:12, color:C.dark }}>
          Join the Community
        </h2>
        <p style={{ fontSize:12, marginTop:14, letterSpacing:".06em",
          textTransform:"uppercase", color:C.dim }}>
          Tips · Recipes · Updates — straight to your inbox
        </p>
        <form style={{ display:"flex", justifyContent:"center",
          maxWidth:440, margin:"36px auto 0" }}
          onSubmit={e => e.preventDefault()}>
          <input name="email" type="email" placeholder="Your email address"
            required
            style={{ flex:1, padding:"14px 18px",
              background:C.bg, border:`1px solid ${C.border}`,
              borderRight:"none", color:C.dark, fontSize:13,
              outline:"none", fontFamily:"'DM Sans',sans-serif",
              borderRadius:0 }}/>
          <button type="submit" className="btn btn-fill"
            style={{ borderRadius:0, flexShrink:0 }}>
            Subscribe
          </button>
        </form>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="r-section" style={{ background:C.dark, padding:"88px 56px",
        textAlign:"center" }}>
        <div style={{ maxWidth:600, margin:"0 auto" }}>
          <div className="label" style={{ marginBottom:16 }}>Ready?</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(36px,4vw,56px)", fontWeight:400,
            lineHeight:1, color:C.cream }}>
            Let&apos;s Build{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Better</em>
          </h2>
          <p style={{ fontSize:15, lineHeight:1.8, color:"rgba(250,247,240,.5)",
            marginTop:20, marginBottom:40, fontWeight:400 }}>
            Take the first step toward lasting results. Apply today and let&apos;s get started.
          </p>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>Apply Now</Link>
            <Link href="/plans" className="btn btn-line-inv"
              style={{ textDecoration:"none" }}>View Plans</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
