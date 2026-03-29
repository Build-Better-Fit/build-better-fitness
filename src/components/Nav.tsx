"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { C } from "@/lib/constants";
import BBLogo from "./BBLogo";

const links = [
  { label: "Home", href: "/" },
  { label: "Coaching", href: "/coaching" },
  { label: "Plans", href: "/plans" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:200,
        height:66,
        display:"flex", alignItems:"center",
        justifyContent:"space-between",
        padding:"0 56px",
        background: scrolled || mobileOpen ? "rgba(250,247,240,.97)" : "transparent",
        backdropFilter: scrolled || mobileOpen ? "blur(16px)" : "none",
        borderBottom: scrolled || mobileOpen ? `1px solid ${C.border}` : "none",
        transition:"all .3s ease",
      }}>
        <BBLogo theme="light" />

        {/* Desktop links */}
        <div className="r-nav-links" style={{ display:"flex", alignItems:"center", gap:36 }}>
          {links.map(({ label, href }) => (
            <Link key={href} href={href}
              className={`nl ${isActive(href) ? "on" : ""}`}
              style={{ textDecoration:"none" }}>
              {label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-fill"
            style={{ padding:"10px 22px", fontSize:10, textDecoration:"none" }}>
            Apply Now
          </Link>
        </div>

        {/* Hamburger button */}
        <button
          className="r-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{
            display:"none",
            flexDirection:"column", gap:5, padding:8,
            background:"none", border:"none", cursor:"pointer",
          }}>
          <span style={{
            display:"block", width:22, height:2, background:C.dark,
            transition:"all .3s",
            transform: mobileOpen ? "translateY(7px) rotate(45deg)" : "none",
          }}/>
          <span style={{
            display:"block", width:22, height:2, background:C.dark,
            transition:"opacity .3s",
            opacity: mobileOpen ? 0 : 1,
          }}/>
          <span style={{
            display:"block", width:22, height:2, background:C.dark,
            transition:"all .3s",
            transform: mobileOpen ? "translateY(-7px) rotate(-45deg)" : "none",
          }}/>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div style={{
          position:"fixed", top:66, left:0, right:0, bottom:0,
          zIndex:199, background:"rgba(250,247,240,.98)",
          backdropFilter:"blur(16px)",
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center", gap:32,
        }}>
          {links.map(({ label, href }) => (
            <Link key={href} href={href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily:"'DM Serif Display',serif",
                fontSize:28, fontWeight:400, color: isActive(href) ? C.orange : C.dark,
                textDecoration:"none", transition:"color .2s",
              }}>
              {label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-fill"
            onClick={() => setMobileOpen(false)}
            style={{ marginTop:16, textDecoration:"none" }}>
            Apply Now
          </Link>
        </div>
      )}
    </>
  );
}
