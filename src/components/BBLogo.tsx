"use client";

import Link from "next/link";
import { C } from "@/lib/constants";

export default function BBLogo({ theme = "light" }: { theme?: "light" | "dark" }) {
  const textCol = theme === "dark" ? C.cream : C.dark;
  const subCol  = theme === "dark" ? "rgba(250,247,240,0.30)" : C.dimmer;
  return (
    <Link href="/" style={{ display:"flex", flexDirection:"column",
      cursor:"pointer", userSelect:"none", gap:0, textDecoration:"none" }}>
      <div style={{
        fontFamily:"'Italiana',serif",
        fontSize:30,
        letterSpacing:"-.01em",
        color:textCol,
        lineHeight:1,
        fontWeight:400,
      }}>BB</div>
      <div style={{
        height:2,
        background:C.orange,
        width:"100%",
        marginTop:2,
      }}/>
      <div style={{
        fontSize:7,
        letterSpacing:".26em",
        textTransform:"uppercase",
        color:C.orange,
        marginTop:3,
        fontFamily:"'DM Sans',sans-serif",
        fontWeight:400,
      }}>FITNESS</div>
    </Link>
  );
}
