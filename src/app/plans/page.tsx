"use client";

import Link from "next/link";
import Image from "next/image";
import { C } from "@/lib/constants";
import Ticker from "@/components/Ticker";

const plans = [
  { tag:"Nutrition", title:"1x Macro Count",
    desc:"Your personalized macros — calculated for your body, goals, and lifestyle. Delivered to your inbox within 72 hours.",
    features:["Custom protein, carb & fat targets","Calorie breakdown tailored to your activity level","Includes a sample day of eating","Guidance on how to hit your macros","Email delivery within 72 hours"],
    image:"/images/f34462_0fbcc24e3bcc469199f77a598e28ad8c~mv2.avif",
    alt:"Amber posing confidently in the gym" },
  { tag:"Nutrition", title:"Custom Meal Plan",
    desc:"A full week of meals designed around your macros and the foods you actually enjoy — refreshed monthly so you never get bored.",
    features:["7-day meal plan with breakfast, lunch, dinner & snacks","Built around your food preferences and dietary needs","Macro breakdown for every meal","2 brand new sample days added each month","Easy-to-follow format with simple recipes"],
    image:"/images/f34462_c73db21721d34916893f62917ddefb7d~mv2.avif",
    alt:"Coaches working together with gym equipment" },
  { tag:"Training",  title:"Custom Workout Program",
    desc:"A progressive training program built for your schedule, equipment, and goals — delivered through the BBF app so you can track every rep.",
    features:["4–6 week periodized program","Home or gym options available","Video demos for every exercise","Log weights & reps in the BBF app","Progressive overload built into every phase"],
    image:"/images/f34462_1cc0256aa4b343c0abd7efa6ed98b8a1~mv2.avif",
    alt:"Rachel demonstrating exercise form" },
];

export default function PlansPage() {
  return (
    <div>
      <section className="r-section" style={{ minHeight:"52vh", display:"flex",
        alignItems:"flex-end", padding:"140px 56px 80px",
        background:`linear-gradient(160deg,#D8EAD8 0%,${C.bg} 55%)`,
        position:"relative", overflow:"hidden" }}>
        <div className="r-watermark" style={{ position:"absolute", right:56, bottom:0, opacity:.04,
          fontFamily:"'DM Serif Display',serif",
          fontSize:180, fontStyle:"italic",
          lineHeight:1, color:C.dark }}>Plans</div>
        <div style={{ position:"relative", zIndex:2 }}>
          <div className="label">À La Carte</div>
          <h1 className="r-h1" style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(64px,7vw,104px)", fontWeight:400,
            lineHeight:.88, marginTop:16, color:C.dark }}>
            Independent<br />
            <em style={{ fontStyle:"italic", color:C.orange }}>Plans</em>
          </h1>
          <p style={{ fontSize:15, lineHeight:1.8, color:C.dim,
            marginTop:24, maxWidth:500, fontWeight:400 }}>
            Not ready for full coaching? Get a custom deliverable built for you — no ongoing commitment required.
          </p>
          <div style={{ display:"flex", gap:16, marginTop:36, flexWrap:"wrap" }}>
            <Link href="/contact" className="btn btn-fill"
              style={{ textDecoration:"none" }}>Get Started</Link>
            <Link href="#plans" className="btn btn-line"
              style={{ textDecoration:"none" }}>View Plans</Link>
          </div>
        </div>
      </section>

      <Ticker />

      <section id="plans" className="r-section" style={{ padding:"96px 56px", background:C.bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="r-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:3 }}>
            {plans.map((p, i) => (
              <div key={i} className="card"
                style={{ background:C.bgAlt,
                  border:`1px solid ${C.border}`,
                  borderBottom:`3px solid ${C.orange}`,
                  display:"flex", flexDirection:"column", overflow:"hidden" }}>
                <div className="r-card-img" style={{ position:"relative", height:280 }}>
                  <Image src={p.image} alt={p.alt} fill
                    style={{ objectFit:"cover", objectPosition:"top" }}
                    sizes="(max-width:768px) 100vw, 33vw" />
                </div>
                <div style={{ padding:"36px 44px 52px", display:"flex",
                  flexDirection:"column", flex:1 }}>
                <div className="label" style={{ marginBottom:14 }}>{p.tag}</div>
                <h3 style={{ fontFamily:"'DM Serif Display',serif",
                  fontSize:32, fontWeight:400, lineHeight:1.1,
                  marginBottom:16, color:C.dark }}>{p.title}</h3>
                <p style={{ fontSize:15, lineHeight:1.8,
                  color:C.dim, marginBottom:24, fontWeight:400 }}>{p.desc}</p>
                <div style={{ flex:1 }}>
                  {p.features.map((f, fi) => (
                    <div key={fi} style={{ display:"flex",
                      alignItems:"flex-start", gap:10,
                      fontSize:12, color:C.dim, marginBottom:10 }}>
                      <div style={{ width:4, height:4, borderRadius:"50%",
                        background:C.orange, marginTop:5, flexShrink:0 }}/>{f}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop:36 }}>
                  <Link href="/contact" className="btn btn-fill"
                    style={{ textDecoration:"none" }}>Get Started</Link>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="r-section" style={{ background:C.orange, padding:"64px 56px",
        textAlign:"center" }}>
        <div style={{ maxWidth:600, margin:"0 auto" }}>
          <div style={{ fontSize:48, color:"rgba(250,247,240,.25)",
            fontFamily:"Georgia,serif", lineHeight:1 }}>&ldquo;</div>
          <p style={{ fontFamily:"'DM Serif Display',serif",
            fontStyle:"italic", fontSize:20, lineHeight:1.65,
            color:C.cream, marginTop:8 }}>
            I got my macros and within a week I could already feel the difference. Best investment I&apos;ve made in myself.
          </p>
          <div style={{ fontSize:10, letterSpacing:".2em",
            textTransform:"uppercase",
            color:"rgba(250,247,240,.65)", marginTop:20 }}>
            — Jordan M., Macro Count Client
          </div>
        </div>
      </section>

      <section className="r-section" style={{ background:C.bgAlt, padding:"72px 56px",
        textAlign:"center", borderTop:`1px solid ${C.border}` }}>
        <h2 style={{ fontFamily:"'DM Serif Display',serif",
          fontSize:44, fontWeight:400, color:C.dark }}>
          Not sure which plan is right?
        </h2>
        <p style={{ fontSize:12, color:C.dim, marginTop:14,
          letterSpacing:".05em", textTransform:"uppercase", fontWeight:400 }}>
          Fill out our intake form and we&apos;ll guide you to the right option.
        </p>
        <div style={{ marginTop:32 }}>
          <Link href="/contact" className="btn btn-fill"
            style={{ textDecoration:"none" }}>
            Find My Plan
          </Link>
        </div>
      </section>
    </div>
  );
}
