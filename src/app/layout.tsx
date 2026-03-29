import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Build Better Fitness",
  description:
    "Personalized coaching, custom macros, and workout programs built for lasting results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="ai">{children}</main>
        <Footer />
        {/* Sticky mobile CTA */}
        <div className="mobile-sticky-cta">
          <a href="/contact" className="btn btn-fill"
            style={{ textDecoration:"none" }}>
            Apply Now
          </a>
        </div>
      </body>
    </html>
  );
}
