"use client";
import Link from "next/link";
import BookingModal from "@/components/BookingModal";

const tests = [
  {
    name: "Quad strength testing",
    icon: "💪",
    what: "We measure how much force your quad (the reconstructed side) can produce compared to your other leg. This is called the limb symmetry index (LSI). A commonly used target is 90% or greater before return to contact sport. [CHRIS TO CONFIRM threshold]",
    why: "Quad weakness is the main modifiable risk factor for ACL re-rupture. The graft replaces the ligament, but the muscles around the knee have to do the job of protecting it.",
  },
  {
    name: "Hop tests",
    icon: "🦘",
    what: "A series of single-leg hop tasks that test your knee's ability to produce and absorb force. Typically includes single-leg hop for distance, triple hop, crossover hop and timed 6-metre hop. We compare the reconstructed leg to the other side. [CHRIS TO CONFIRM which tests you use]",
    why: "Hop tests measure functional performance — the kind of force your knee encounters when you're running, cutting and landing. Strength in the gym doesn't always translate.",
  },
  {
    name: "Sport-specific tasks",
    icon: "⚽",
    what: "Depending on your sport, we assess cutting, pivoting, kicking mechanics, sprint speed and reactive agility. These are tested at match-realistic speed, not controlled gym conditions. [CHRIS TO CONFIRM]",
    why: "Return-to-sport testing that only happens in a clinical setting misses the demands of actual sport. We want to see how your knee handles the stuff that actually matters.",
  },
  {
    name: "Force plates [CHRIS TO CONFIRM]",
    icon: "📊",
    what: "Force plate testing measures how evenly you load both legs during landing and jumping tasks. Asymmetries in landing mechanics are a risk factor for re-injury that isn't always visible to the eye. [CHRIS TO CONFIRM if force plates are used at Stride]",
    why: "Athletes can pass strength and hop tests while still landing with significant asymmetry. Force plates make that visible.",
  },
];

function openModal() {
  if (typeof (window as any).openModal === "function") (window as any).openModal();
}

export default function ACLReturnToSportTesting() {
  return (
    <>
      <div style={{ paddingTop: 66 }}>
        <section style={{ background: "var(--navy)", padding: "72px var(--px) 56px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", textDecoration: "none" }}>ACL Rehab</Link>
              <span style={{ color: "rgba(255,255,255,0.25)" }}>›</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem" }}>Return-to-sport testing</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.8rem,6.5vw,5rem)", lineHeight: 0.95, letterSpacing: "0.02em", color: "#fff", marginBottom: 24 }}>
              Return-to-sport testing.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.05rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 20 }}>
              The question at the end of ACL rehab isn&rsquo;t &ldquo;how long has it been?&rdquo; — it&rsquo;s
              &ldquo;does your knee pass the tests that predict whether it&rsquo;s ready?&rdquo; This page explains
              what we test and why each piece matters.
            </p>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", marginBottom: 32 }}>
              Clearance to return to contact sport is based on passing these tests, not reaching a specific week post-surgery.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" className="btn btn-white" style={{ textDecoration: "none" }}>← ACL Rehab overview</Link>
              <button className="btn btn-primary" onClick={openModal}>Book my assessment →</button>
            </div>
          </div>
        </section>

        {/* Tests */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.2rem)", color: "#fff", marginBottom: 12, lineHeight: 1 }}>
              What we test.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginBottom: 40 }}>
              These tests are used together — passing one but not others doesn&rsquo;t clear you. The full picture matters.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {tests.map(({ name, icon, what, why }) => (
                <div key={name} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0 20px", paddingBottom: 32, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ fontSize: "1.8rem", lineHeight: 1 }}>{icon}</div>
                  <div>
                    <h3 style={{ color: "#fff", fontWeight: 700, marginBottom: 10, fontSize: "1.05rem" }}>{name}</h3>
                    <p style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.92rem", lineHeight: 1.75, marginBottom: 10 }}><strong style={{ color: "rgba(255,255,255,0.9)" }}>What:</strong> {what}</p>
                    <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.88rem", lineHeight: 1.65 }}><strong style={{ color: "rgba(255,255,255,0.75)" }}>Why it matters:</strong> {why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* When testing happens */}
        <section style={{ background: "var(--navy)", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              When does testing happen?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "0.97rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 16 }}>
              Testing doesn&rsquo;t happen just at the end of rehab. We test at key milestones throughout — typically at the phase transitions — so you have objective data on your progress and we can adjust the program when targets aren&rsquo;t being met.
            </p>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "0.97rem", lineHeight: 1.78, maxWidth: 640 }}>
              The formal return-to-sport testing battery happens when you&rsquo;re approaching the end of rehab and your physio thinks you&rsquo;re close to ready. If you pass, you get cleared. If you don&rsquo;t, we know exactly what&rsquo;s holding you back and what to work on. [CHRIS TO CONFIRM]
            </p>
          </div>
        </section>

        {/* Related */}
        <section style={{ background: "#0a1927", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "36px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Also in the ACL hub</div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>ACL Rehab overview →</Link>
              <Link href="/acl-rehab/week-by-week" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>Week by week →</Link>
              <Link href="/acl-rehab/prehab" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>ACL Prehab →</Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "var(--navy)", padding: "56px var(--px)", textAlign: "center" }}>
          <div style={{ maxWidth: 540, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,4.5vw,3.4rem)", color: "#fff", lineHeight: 0.95, marginBottom: 20 }}>
              Want to know where you&rsquo;re at?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 28 }}>
              Initial Assessment $145. We test where you are and tell you what it will take to get cleared.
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
