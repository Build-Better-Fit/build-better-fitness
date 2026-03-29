"use client";

import Link from "next/link";
import { C } from "@/lib/constants";
import BBLogo from "./BBLogo";

const columns = [
  { h: "Programs", links: [
    { label: "Coaching", href: "/coaching" },
    { label: "Plans", href: "/plans" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ]},
  { h: "Resources", links: [
    { label: "Apply Now", href: "/contact" },
    { label: "Get Started", href: "/contact" },
  ]},
  { h: "Social", links: [
    { label: "Instagram", href: "https://instagram.com/buildbetterfit", external: true },
  ]},
];

export default function Footer() {
  return (
    <footer style={{ background:C.dark, padding:"72px 56px 44px" }} className="r-section">
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div className="r-footer-grid" style={{ display:"grid",
          gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:64, marginBottom:56 }}>
          <div>
            <BBLogo theme="dark" />
            <p style={{ fontSize:12, lineHeight:1.9,
              color:"rgba(250,247,240,.4)", maxWidth:260, marginTop:20 }}>
              Personalized coaching, custom macros, and workout programs built for lasting results. Consistency over perfection.
            </p>
          </div>
          {columns.map(col => (
            <div key={col.h}>
              <div style={{ fontSize:9, letterSpacing:".28em",
                textTransform:"uppercase", color:C.orange,
                marginBottom:20 }}>{col.h}</div>
              {col.links.map(l => (
                <Link key={l.label} href={l.href}
                  {...("external" in l ? { target:"_blank", rel:"noopener noreferrer" } : {})}
                  style={{ display:"block", fontSize:12,
                    color:"rgba(250,247,240,.35)",
                    marginBottom:12, textDecoration:"none",
                    transition:"color .2s" }}
                  onMouseOver={e => (e.currentTarget.style.color = "rgba(250,247,240,.8)")}
                  onMouseOut={e => (e.currentTarget.style.color = "rgba(250,247,240,.35)")}
                >{l.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:"1px solid rgba(250,247,240,.08)",
          paddingTop:24, display:"flex", justifyContent:"space-between",
          flexWrap:"wrap", gap:12 }}>
          <div style={{ fontSize:11, color:"rgba(250,247,240,.25)" }}>
            © {new Date().getFullYear()} Build Better Fitness
          </div>
          <a href="https://instagram.com/buildbetterfit" target="_blank" rel="noopener noreferrer"
            style={{ fontSize:11, color:"rgba(250,247,240,.25)", textDecoration:"none" }}>
            @buildbetterfit
          </a>
        </div>
      </div>
    </footer>
  );
}
