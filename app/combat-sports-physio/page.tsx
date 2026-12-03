"use client";
import CombatSportsPage from "@/components/sections/CombatSportsPage";
import CTA from "@/components/sections/CTA";
import BookingModal from "@/components/BookingModal";
import InjuryQuiz from "@/components/sections/InjuryQuiz";
import Script from "next/script";
import Link from "next/link";

const faqs = [
  { q: "Will I have to stop training?", a: "Rarely completely. We'll show you what you can keep doing and how to modify the rest." },
  { q: "Do I need a referral?", a: "No. Book directly." },
  { q: "What does it cost?", a: "The Initial Assessment is $145 across two sessions, including diagnosis, testing and a written plan. Private health claimable." },
  { q: "Hurt at training on the weekend?", a: "Our Sunday clinic runs 9am–2pm. Walk in, no booking or referral needed." },
  { q: "Am I overreacting by booking?", a: "No. Most athletes wait to see if something settles. If it hasn't, or it keeps coming back, it's worth knowing why. Sometimes the answer is reassuring." },
];

const SPORTS = ["BJJ", "MMA", "Boxing", "Wrestling", "Muay Thai", "Kickboxing"];

export default function CombatSportsPhysioPage() {
  return (
    <>
      <CombatSportsPage faqs={faqs} />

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

      <CTA />
      <BookingModal />
      <InjuryQuiz />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }}
      />
    </>
  );
}
