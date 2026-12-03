"use client";
import KneePainPage from "@/components/sections/KneePainPage";
import BookingModal from "@/components/BookingModal";
import Link from "next/link";

const faqs = [
  {
    q: "Do I need a scan?",
    a: "Not always. We'll assess whether imaging is likely to change how we manage your knee. Often it doesn't — but when it does, we'll tell you.",
  },
  {
    q: "What if I've had pain for a long time?",
    a: "Long-standing knee pain is usually more complex, but it's rarely untreatable. We build a program around what your knee can tolerate now and progress from there.",
  },
  {
    q: "Can I still train with knee pain?",
    a: "Usually yes, with modification. We work out what's safe and build your training around it — not around stopping.",
  },
  {
    q: "Will you just give me more exercises?",
    a: "Often fewer, better placed. Rehab works best when it fits into your normal training, not on top of it.",
  },
  {
    q: "Do I need a referral?",
    a: "No. Most athletes wait to see if something settles. If it hasn't, or it keeps coming back, it's worth knowing why. Sometimes the answer is reassuring.",
  },
];

const SPORTS = ["AFL / football", "Soccer", "Netball", "Running", "Basketball"];

export default function KneePainAthletesPage() {
  return (
    <>
      <KneePainPage faqs={faqs} />

      {/* Sports we see this in */}
      <section style={{ background: "#0a1927", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "32px var(--px)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Sports we see this in</span>
          {SPORTS.map(s => (
            <span key={s} style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", padding: "4px 12px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.1)" }}>{s}</span>
          ))}
        </div>
      </section>

      {/* After rehab */}
      <section style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "40px var(--px)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>After rehab</div>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 1.7, maxWidth: 480 }}>Once you&apos;re back to full training, the Return to Perform program ($185 per week) rebuilds your physical output for your sport.</p>
          </div>
          <Link href="/performance-programs" className="btn btn-primary" style={{ textDecoration: "none", whiteSpace: "nowrap" }}>Performance programs →</Link>
        </div>
      </section>

      {/* Surgeon / GP */}
      <section style={{ background: "#0a1927", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "24px var(--px)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>Are you a surgeon or GP?</span>
          <Link href="/refer" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.85rem" }}>Refer a patient →</Link>
        </div>
      </section>

      <BookingModal />
    </>
  );
}
