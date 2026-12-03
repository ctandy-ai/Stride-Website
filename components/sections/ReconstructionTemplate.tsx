"use client";

import Link from "next/link";
import BookingModal from "@/components/BookingModal";

export interface ReconPhase {
  phase: string;
  title: string;
  typically: string;
  what: string;
  gate?: string; // testing milestone to advance
}

export interface ReconFAQ {
  q: string;
  a: string;
}

export interface ReconstructionPageProps {
  h1: string;
  intro: string;
  whoItsFor: string;
  phases: ReconPhase[];
  whileRehabbing: string;
  faqs: ReconFAQ[];
  relatedLinks: { href: string; label: string }[];
  schemaJson: object;
}

function openModal() {
  if (typeof (window as any).openModal === "function") (window as any).openModal();
}

export default function ReconstructionTemplate({
  h1,
  intro,
  whoItsFor,
  phases,
  whileRehabbing,
  faqs,
  relatedLinks,
  schemaJson,
}: ReconstructionPageProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      <div style={{ paddingTop: 66 }}>

        {/* Hero */}
        <section style={{ background: "var(--navy)", padding: "72px var(--px) 60px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>Reconstruction rehab · Moonee Ponds</div>
            <h1 style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(2.8rem, 6.5vw, 5rem)",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              color: "#fff",
              marginBottom: 24,
            }}>
              {h1}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.05rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 36 }}>
              {intro}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={openModal}>
                Book my assessment →
              </button>
              <a href="tel:+61483918427" className="btn btn-white" style={{ textDecoration: "none" }}>
                Call us
              </a>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem", marginTop: 14 }}>
              No referral needed · Private health claimable · 13-15 Puckle Street, Moonee Ponds
            </p>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>Who it's for</div>
            <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", lineHeight: 1.8, maxWidth: 680 }}
              dangerouslySetInnerHTML={{ __html: whoItsFor }} />
          </div>
        </section>

        {/* Rehab phases */}
        <section style={{ background: "var(--navy)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>How rehab is staged</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.4rem)", color: "#fff", marginBottom: 12, lineHeight: 1 }}>
              Phases and testing gates.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.88rem", marginBottom: 36 }}>
              Timeframes are typical ranges. Moving between phases depends on passing the testing criteria, not the calendar.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {phases.map((p, i) => (
                <div key={p.phase} style={{
                  borderLeft: "3px solid var(--blue)",
                  paddingLeft: 24,
                  paddingBottom: 32,
                  marginBottom: i < phases.length - 1 ? 0 : 0,
                  position: "relative",
                }}>
                  <div style={{ position: "absolute", left: -10, top: 0, width: 18, height: 18, borderRadius: "50%", background: "var(--blue)" }} />
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
                    {p.phase} · Typically {p.typically}
                  </div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", marginBottom: 8 }}>{p.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: p.gate ? 10 : 0 }}>{p.what}</div>
                  {p.gate && (
                    <div style={{ background: "rgba(27,144,245,0.12)", border: "1px solid rgba(27,144,245,0.3)", borderRadius: 6, padding: "8px 14px", display: "inline-block", color: "var(--blue)", fontSize: "0.82rem", fontWeight: 600 }}>
                      Testing gate: {p.gate}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section style={{ background: "rgba(27,144,245,0.07)", borderTop: "1px solid rgba(27,144,245,0.18)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>What's included</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.4rem)", color: "#fff", marginBottom: 24, lineHeight: 1 }}>
              Return to Perform — $185 per week.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20, marginBottom: 32 }}>
              {[
                { icon: "👤", label: "Weekly 1:1 physio", detail: "One session per week with your physio — not a gym session with a check-in." },
                { icon: "🏋️", label: "Sport-specific S&C", detail: "Strength and conditioning built around your sport and your body, not a generic program." },
                { icon: "🏟️", label: "Gym access", detail: "Full access to the Stride gym between sessions to work through your program." },
                { icon: "📱", label: "Direct physio access", detail: "Message your physio between sessions. Questions don't wait for your next appointment." },
                { icon: "📊", label: "Return-to-sport testing", detail: "Formal strength and function testing at each milestone so you know exactly where you are." },
              ].map(({ icon, label, detail }) => (
                <div key={label} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 10, padding: "20px 18px" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 10 }}>{icon}</div>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 6, fontSize: "0.95rem" }}>{label}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: 1.65 }}>{detail}</div>
                </div>
              ))}
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>
              Initial Assessment $145 · Return to Perform $185 per week · No referral needed · Private health claimable
            </p>
          </div>
        </section>

        {/* Keep training while rehabbing */}
        <section style={{ background: "var(--navy)", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>Keep training</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.4rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              Rehab doesn't mean stopping.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.78, maxWidth: 660, fontSize: "1rem" }}
              dangerouslySetInnerHTML={{ __html: whileRehabbing }} />
          </div>
        </section>

        {/* After rehab */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>After rehab</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.4rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              Performance programs.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.78, maxWidth: 660, marginBottom: 24 }}>
              Once you&rsquo;ve cleared return-to-sport testing, the{" "}
              <Link href="/performance-programs" style={{ color: "var(--blue)" }}>
                Return to Perform performance program
              </Link>{" "}
              rebuilds your physical output for your sport — not just getting back on the field, but
              performing the way you were before. It runs alongside your season.
            </p>
            <Link href="/performance-programs" style={{ color: "var(--blue)", fontWeight: 700 }}>
              Performance programs →
            </Link>
          </div>
        </section>

        {/* Surgeon / GP refer link */}
        <section style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "32px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>Are you a surgeon or GP?</span>
            <Link href="/refer" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>
              Refer a patient →
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 32 }}>
              Common questions.
            </h2>
            {faqs.map(({ q, a }) => (
              <div key={q} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 24, marginBottom: 24 }}>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", marginBottom: 10 }}>{q}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.78, fontSize: "0.95rem" }}>{a}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Related links */}
        <div style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "36px var(--px)", textAlign: "center" }}>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>
            Related
          </div>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            {relatedLinks.map(({ href, label }) => (
              <Link key={href} href={href} style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none" }}>
                {label} →
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <section style={{ background: "rgba(27,144,245,0.09)", borderTop: "1px solid rgba(27,144,245,0.2)", padding: "64px var(--px)", textAlign: "center" }}>
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.4rem,5vw,3.8rem)", color: "#fff", lineHeight: 0.95, marginBottom: 20 }}>
              Ready to start?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 32 }}>
              Initial Assessment $145. No referral. Private health claimable same day.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={openModal}>Book my assessment →</button>
              <a href="tel:+61483918427" className="btn btn-white" style={{ textDecoration: "none" }}>Call us</a>
            </div>
          </div>
        </section>
      </div>
      <BookingModal />
    </>
  );
}
