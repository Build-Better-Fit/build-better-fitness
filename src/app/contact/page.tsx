"use client";

import Link from "next/link";
import { C } from "@/lib/constants";
import Ticker from "@/components/Ticker";

function Field({ label, id, type = "text", required = false }: {
  label: string; id: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} style={{ fontSize:9, letterSpacing:".2em",
        textTransform:"uppercase", color:C.dimmer,
        display:"block", marginBottom:8 }}>{label}</label>
      <input id={id} name={id} type={type} required={required}
        style={{ width:"100%", background:C.bg,
        border:`1px solid ${C.border}`,
        padding:"14px 16px", color:C.dark, fontSize:13,
        outline:"none", fontFamily:"'DM Sans',sans-serif" }}/>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div>
      <section className="r-section" style={{ minHeight:"44vh", display:"flex",
        alignItems:"flex-end", padding:"140px 56px 80px",
        background:`linear-gradient(160deg,#D8E4EA 0%,${C.bg} 55%)` }}>
        <div>
          <div className="label">Get In Touch</div>
          <h1 className="r-h1" style={{ fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(64px,7vw,104px)", fontWeight:400,
            lineHeight:.88, marginTop:16, color:C.dark }}>
            How Can We<br />
            <em style={{ fontStyle:"italic", color:C.orange }}>Help?</em>
          </h1>
          <p style={{ fontSize:14, color:C.dim, marginTop:20,
            maxWidth:440, lineHeight:1.8, fontWeight:400 }}>
            Fill out the form and we&apos;ll respond within 24 hours. Find us on Instagram at{" "}
            <a href="https://instagram.com/buildbetterfit" target="_blank" rel="noopener noreferrer"
              style={{ color:C.orange, textDecoration:"none" }}>@buildbetterfit</a>.
          </p>
        </div>
      </section>

      <Ticker />

      <section className="r-section" style={{ padding:"96px 56px", background:C.bg }}>
        <div className="r-contact-grid" style={{ maxWidth:1020, margin:"0 auto",
          display:"grid", gridTemplateColumns:"3fr 2fr", gap:80 }}>
          <div>
            <div className="label" style={{ marginBottom:28 }}>
              Send a Message
            </div>
            <form action="#" method="POST" onSubmit={e => e.preventDefault()}>
              <div className="r-form-row" style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
                gap:14, marginBottom:14 }}>
                <Field label="First Name" id="firstName" required />
                <Field label="Last Name" id="lastName" required />
              </div>
              <div className="r-form-row" style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
                gap:14, marginBottom:14 }}>
                <Field label="Email Address" id="email" type="email" required />
                <Field label="Phone (optional)" id="phone" type="tel" />
              </div>
              <div style={{ marginBottom:14 }}>
                <label htmlFor="interest" style={{ fontSize:9, letterSpacing:".2em",
                  textTransform:"uppercase", color:C.dimmer,
                  display:"block", marginBottom:8 }}>I&apos;m Interested In</label>
                <select id="interest" name="interest" style={{ width:"100%", background:C.bg,
                  border:`1px solid ${C.border}`,
                  padding:"14px 16px", color:C.dim, fontSize:13,
                  outline:"none", fontFamily:"'DM Sans',sans-serif" }}>
                  {["1:1 Coaching","Custom Macro Count","Custom Meal Plan",
                    "Workout Program","General Question"].map(o =>
                    <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div style={{ marginBottom:32 }}>
                <label htmlFor="message" style={{ fontSize:9, letterSpacing:".2em",
                  textTransform:"uppercase", color:C.dimmer,
                  display:"block", marginBottom:8 }}>Message</label>
                <textarea id="message" name="message" rows={5} style={{ width:"100%", background:C.bg,
                  border:`1px solid ${C.border}`,
                  padding:"14px 16px", color:C.dark, fontSize:13,
                  outline:"none", resize:"vertical",
                  fontFamily:"'DM Sans',sans-serif" }}/>
              </div>
              <button type="submit" className="btn btn-fill">Send Message</button>
            </form>
          </div>

          <div>
            <div className="label" style={{ marginBottom:28 }}>Find Us</div>
            <div style={{ borderBottom:`1px solid ${C.border}`, padding:"22px 0" }}>
              <div style={{ fontSize:9, letterSpacing:".22em",
                textTransform:"uppercase", color:C.orange,
                marginBottom:8 }}>Instagram</div>
              <a href="https://instagram.com/buildbetterfit" target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize:15, fontWeight:400, color:C.dark,
                  textDecoration:"none" }}>@buildbetterfit</a>
            </div>
            <div style={{ borderBottom:`1px solid ${C.border}`, padding:"22px 0" }}>
              <div style={{ fontSize:9, letterSpacing:".22em",
                textTransform:"uppercase", color:C.orange,
                marginBottom:8 }}>Email</div>
              <a href="mailto:hello@buildbetterfit.com"
                style={{ fontSize:15, fontWeight:400, color:C.dark,
                  textDecoration:"none" }}>hello@buildbetterfit.com</a>
            </div>
            <div style={{ borderBottom:`1px solid ${C.border}`, padding:"22px 0" }}>
              <div style={{ fontSize:9, letterSpacing:".22em",
                textTransform:"uppercase", color:C.orange,
                marginBottom:8 }}>Response Time</div>
              <div style={{ fontSize:15, fontWeight:400,
                color:C.dark }}>Within 24 hours</div>
            </div>
            <div style={{ marginTop:40, background:C.bgAlt, padding:"32px",
              border:`1px solid ${C.border}` }}>
              <div className="label" style={{ marginBottom:12 }}>
                Ready to Apply?
              </div>
              <p style={{ fontSize:15, color:C.dim, lineHeight:1.7,
                marginBottom:24, fontWeight:400 }}>
                Ready to start your coaching journey? Go straight to the application.
              </p>
              <Link href="/contact" className="btn btn-fill"
                style={{ textDecoration:"none" }}>Start Application</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
