"use client";

import Link from "next/link";
import Image from "next/image";
import { C } from "@/lib/constants";
import Ticker from "@/components/Ticker";

const coaches = [
  { name:"Amber", title:"Co-Founder & Coach",
    focus:"Macro-based nutrition · Strength training · Body recomposition",
    bio:"Amber's passion for fitness began as a college soccer player, where she learned firsthand how nutrition fuels performance. After years navigating her own health journey and discovering the power of macro tracking, she built Build Better Fitness to share that same freedom with others. Her philosophy: no restriction, no perfection — just consistency and progress.",
    certs:["NASM-CPT","Precision Nutrition L1"], stat:"30+", statLabel:"Clients" },
  { name:"Rachel", title:"Co-Founder & Coach",
    focus:"Habit building · Flexible dieting · Sustainable weight loss",
    bio:"Rachel believes the best nutrition plan is one you can maintain for life. With a background in nutrition science and a passion for making healthy eating approachable, she brings a balanced, real-world perspective to every client. She specializes in helping people build lasting habits without giving up the foods they love.",
    certs:["Precision Nutrition L1","Certified Health Coach"], stat:"25+", statLabel:"Clients" },
];

const coachPhotos: Record<string, string> = {
  Amber: "/images/f34462_247cc2be63e649a598ad3bd00c318fc5~mv2.avif",
  Rachel: "/images/f34462_5af6a4d3c92f4016b730e33bd26df5a6~mv2.avif",
};

function PhotoCard({ coach }: { coach: typeof coaches[number] }) {
  return (
    <div>
      <div style={{ aspectRatio:"5/6",
        border:`1px solid ${C.border}`, position:"relative",
        overflow:"hidden" }}>
        <Image src={coachPhotos[coach.name]} alt={`${coach.name} — ${coach.title}`} fill
          style={{ objectFit:"cover", objectPosition:"top" }}
          sizes="(max-width:768px) 100vw, 40vw" unoptimized />
      </div>
      <div style={{ marginTop:16 }}>
        <div style={{ fontFamily:"'DM Serif Display',serif",
          fontSize:30, color:C.orange }}>{coach.stat}</div>
        <div style={{ fontSize:9, letterSpacing:".2em",
          textTransform:"uppercase", color:C.dimmer,
          marginTop:2 }}>{coach.statLabel}</div>
      </div>
    </div>
  );
}

function BioCard({ coach }: { coach: typeof coaches[number] }) {
  return (
    <div style={{ display:"flex", flexDirection:"column",
      justifyContent:"center" }}>
      <div className="label">{coach.title}</div>
      <h2 style={{ fontFamily:"'DM Serif Display',serif",
        fontSize:"clamp(52px,5.5vw,80px)", fontWeight:400,
        lineHeight:.9, marginTop:12, color:C.dark }}>{coach.name}</h2>
      <div className="rule"/>
      <p style={{ fontSize:15, lineHeight:1.9, color:C.dim,
        marginBottom:32, fontWeight:400 }}>{coach.bio}</p>
      <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:24 }}>
        <div style={{ fontSize:9, letterSpacing:".22em",
          textTransform:"uppercase", color:C.orange, marginBottom:12 }}>
          Certifications
        </div>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          {coach.certs.map(c => (
            <span key={c} style={{ fontSize:11, padding:"6px 14px",
              border:"1px solid rgba(232,120,74,.3)",
              color:C.dim }}>{c}</span>
          ))}
        </div>
        <div style={{ marginTop:14, fontSize:10, letterSpacing:".15em",
          textTransform:"uppercase", color:C.dimmer }}>
          Specialty: {coach.focus}
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div>
      <section className="r-section" style={{ minHeight:"48vh", display:"flex",
        alignItems:"flex-end", padding:"140px 56px 80px",
        background:`linear-gradient(160deg,#DDD8EA 0%,${C.bg} 55%)` }}>
        <div>
          <div className="label">The Team</div>
          <h1 className="r-h1" style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(64px,7vw,104px)", fontWeight:400,
            lineHeight:.88, marginTop:16, color:C.dark }}>
            Meet Your<br />
            <em style={{ fontStyle:"italic", color:C.orange }}>Coaches</em>
          </h1>
        </div>
      </section>

      <Ticker />

      {/* ── ORIGIN STORY ── */}
      <section className="r-section" style={{ padding:"96px 56px", background:C.bgAlt }}>
        <div className="r-coach-grid" style={{ maxWidth:1200, margin:"0 auto",
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
          <div>
            <div className="label">Our Story</div>
            <div className="rule" />
            <h2 style={{ fontFamily:"'DM Serif Display',serif",
              fontSize:"clamp(36px,5vw,60px)", fontWeight:400,
              lineHeight:.92, marginBottom:32, color:C.dark }}>
              Best Friends. Business Partners.{" "}
              <em style={{ fontStyle:"italic", color:C.orange }}>Your Coaches.</em>
            </h2>
            <p style={{ fontSize:15, lineHeight:1.9, color:C.dim, fontWeight:400, marginBottom:20 }}>
              We&apos;re Amber and Rachel — best friends and the co-founders of Build Better Fitness. We met in 2020 through mutual friends and bonded instantly over a shared love of health, fitness, and big goals.
            </p>
            <p style={{ fontSize:15, lineHeight:1.9, color:C.dim, fontWeight:400, marginBottom:20 }}>
              Life took us to different states — Amber to California, Rachel to Colorado — but distance never slowed us down. We kept flying out to see each other, coaching clients, refining our styles, and building toward something bigger.
            </p>
            <p style={{ fontSize:15, lineHeight:1.9, color:C.dim, fontWeight:400 }}>
              On January 1, 2024, we made it official. Build Better Fitness was born — rooted in education, real accountability, and sustainable results. Watching our clients transform physically, mentally, and emotionally has been the most rewarding thing we&apos;ve ever done.
            </p>
          </div>
          <div className="r-story-photo" style={{ position:"relative", minHeight:600, aspectRatio:"2/3" }}>
            <Image src="/images/f34462_96dd8c1dd500494fb3c1f0cd2f08bbf4~mv2.avif"
              alt="Amber and Rachel standing together in the gym"
              fill style={{ objectFit:"cover", objectPosition:"center" }}
              sizes="(max-width:768px) 100vw, 600px" unoptimized />
          </div>
        </div>
        <p style={{ fontFamily:"'DM Serif Display',serif", fontStyle:"italic",
          fontSize:20, color:C.dark, textAlign:"center", marginTop:56 }}>
          And we&apos;re just getting started.
        </p>
      </section>

      <section className="r-section" style={{ padding:"100px 56px", background:C.bg }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          {coaches.map((coach, i) => (
            <div key={i} className="r-coach-grid" style={{ display:"grid",
              gridTemplateColumns: i%2===0 ? "5fr 7fr" : "7fr 5fr",
              gap:80, marginBottom:96, alignItems:"center" }}>
              {i%2===0
                ? <><PhotoCard coach={coach} /><BioCard coach={coach} /></>
                : <><BioCard coach={coach} /><PhotoCard coach={coach} /></>
              }
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="r-section" style={{ background:C.dark, padding:"88px 56px",
        textAlign:"center" }}>
        <div style={{ maxWidth:600, margin:"0 auto" }}>
          <div className="label" style={{ marginBottom:16 }}>Ready to Start?</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(36px,4vw,56px)", fontWeight:400,
            lineHeight:1, color:C.cream }}>
            Your Transformation{" "}
            <em style={{ fontStyle:"italic", color:C.orange }}>Starts Here</em>
          </h2>
          <p style={{ fontSize:14, lineHeight:1.8, color:"rgba(250,247,240,.5)",
            marginTop:20, marginBottom:40, fontWeight:400 }}>
            Whether you need coaching, a custom plan, or just want to learn more — we&apos;re here to help.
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
