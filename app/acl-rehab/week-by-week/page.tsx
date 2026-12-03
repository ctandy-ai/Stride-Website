"use client";
import Link from "next/link";
import BookingModal from "@/components/BookingModal";


const phases = [
  {
    id: "prehab",
    phase: "Before surgery",
    title: "Prehab",
    typically: "4–8 weeks before surgery",
    icon: "🏋️",
    content: [
      "If the timing allows, building quad and hamstring strength before surgery gives you a better starting point post-op. Athletes who come in with higher pre-op strength typically reach their strength targets faster after reconstruction.",
      "In this phase: swelling management, quad activation, single-leg work where possible, maintaining fitness. The knee doesn't have to feel great for prehab to be useful.",
    ],
    gate: null,
    link: { href: "/acl-rehab/prehab", label: "More on ACL prehab" },
  },
  {
    id: "phase1",
    phase: "Phase 1",
    title: "Protect the graft and control swelling",
    typically: "weeks 0–6 post-surgery",
    icon: "🛡️",
    content: [
      "The graft (whether hamstring, patella tendon, or other) needs to be protected while it starts integrating. The goals in this phase are: full knee extension (straightening), control of swelling, and early quad activation.",
      "Exercises: quad sets, straight-leg raises, heel slides. Crutches used initially and gradually discarded as weight-bearing becomes comfortable. The knee should not lock up — extension work is a priority from day one.",
      "What you can do: upper body training, stationary bike (low resistance, full revolution as tolerated), pool walking when wound is healed.",
    ],
    gate: "Full knee extension, minimal swelling, single-leg stance without compensation [CHRIS TO CONFIRM]",
    link: null,
  },
  {
    id: "phase2",
    phase: "Phase 2",
    title: "Build quad strength",
    typically: "weeks 6–16",
    icon: "💪",
    content: [
      "This phase is primarily about quad strength. The quad is the muscle most affected by ACL reconstruction — it switches off and needs to be retrained deliberately.",
      "Exercises: leg press, step-ups, split squats, cycling. The hamstring graft site (if applicable) also needs graduated loading. Closed-chain exercises are introduced before open-chain.",
      "No running yet. Cardiovascular work via bike and pool. This is a good time to build upper body and hip strength.",
    ],
    gate: "Quad strength symmetry >60% compared to opposite leg [CHRIS TO CONFIRM]",
    link: null,
  },
  {
    id: "phase3",
    phase: "Phase 3",
    title: "Running and agility",
    typically: "weeks 16–28",
    icon: "🏃",
    content: [
      "Straight-line running is introduced when quad strength targets are met. Running form is assessed — compensatory patterns built up during the non-running phase are common and need to be addressed.",
      "Change of direction, cutting and lateral movement are introduced progressively once straight-line running is comfortable. Reactive agility drills come after controlled agility.",
      "Sport-specific conditioning increases through this phase. Running volume and intensity build using a structured program.",
    ],
    gate: "Quad strength >70%, hop symmetry >70%, running mechanics assessed [CHRIS TO CONFIRM]",
    link: null,
  },
  {
    id: "phase4",
    phase: "Phase 4",
    title: "Return to training",
    typically: "weeks 28–40",
    icon: "⚽",
    content: [
      "Full team training reintroduction. This is broken into stages: non-contact drills first, then modified contact, then full contact. The progression is deliberate — not because the knee can't handle it, but because the whole system (strength, agility, confidence) needs time.",
      "Formal return-to-sport testing is completed before full competition. Passing testing is what clears you to play, not reaching a certain week.",
    ],
    gate: "Return-to-sport testing passed: quad symmetry, hop tests and sport-specific tasks [CHRIS TO CONFIRM] — see testing page",
    link: { href: "/acl-rehab/return-to-sport-testing", label: "What return-to-sport testing involves" },
  },
  {
    id: "phase5",
    phase: "After clearance",
    title: "Performance",
    typically: "9–12+ months post-surgery",
    icon: "🏆",
    content: [
      "Return to sport is not the end of the program. Returning to your previous level of performance takes additional time and focused work. Athletes who continue structured training after return to sport typically have lower re-injury rates.",
      "The Return to Perform program is designed for exactly this stage — building physical output for your specific sport after rehab is done.",
    ],
    gate: null,
    link: { href: "/performance-programs", label: "Return to Perform program" },
  },
];

function openModal() {
  if (typeof (window as any).openModal === "function") (window as any).openModal();
}

export default function ACLWeekByWeek() {
  return (
    <>
      <div style={{ paddingTop: 66 }}>
        {/* Hero */}
        <section style={{ background: "var(--navy)", padding: "72px var(--px) 56px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", textDecoration: "none" }}>ACL Rehab</Link>
              <span style={{ color: "rgba(255,255,255,0.25)" }}>›</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem" }}>Week by week</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.8rem,6.5vw,5rem)", lineHeight: 0.95, letterSpacing: "0.02em", color: "#fff", marginBottom: 24 }}>
              ACL rehab week by week.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.05rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 20 }}>
              What to expect from before surgery through to return to sport — the phases,
              what happens in each one, and the testing that decides when you move forward.
            </p>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", lineHeight: 1.65, maxWidth: 640, marginBottom: 32 }}>
              Timeframes are typical ranges. ACL reconstruction rehab typically takes 9–12 months. The number
              that matters isn&rsquo;t how many weeks it&rsquo;s been — it&rsquo;s whether you pass the
              testing that tells us your knee is ready.{" "}
              <Link href="/acl-rehab/return-to-sport-testing" style={{ color: "var(--blue)" }}>
                More on return-to-sport testing →
              </Link>
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" className="btn btn-white" style={{ textDecoration: "none" }}>← ACL Rehab overview</Link>
              <button className="btn btn-primary" onClick={openModal}>Book my assessment →</button>
            </div>
          </div>
        </section>

        {/* Phase timeline */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {phases.map((p, i) => (
              <div key={p.id} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0 28px", marginBottom: i < phases.length - 1 ? 48 : 0 }}>
                {/* Timeline dot + line */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(27,144,245,0.15)", border: "2px solid var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
                    {p.icon}
                  </div>
                  {i < phases.length - 1 && (
                    <div style={{ width: 2, flex: 1, background: "rgba(27,144,245,0.2)", marginTop: 8 }} />
                  )}
                </div>
                {/* Content */}
                <div style={{ paddingBottom: i < phases.length - 1 ? 0 : 0 }}>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
                    {p.phase} · Typically {p.typically}
                  </div>
                  <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.6rem,3vw,2.2rem)", color: "#fff", marginBottom: 16, lineHeight: 1 }}>
                    {p.title}
                  </h2>
                  {p.content.map((para, j) => (
                    <p key={j} style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.95rem", lineHeight: 1.78, marginBottom: 12 }}>{para}</p>
                  ))}
                  {p.gate && (
                    <div style={{ background: "rgba(27,144,245,0.1)", border: "1px solid rgba(27,144,245,0.25)", borderRadius: 7, padding: "10px 16px", display: "inline-block", color: "var(--blue)", fontSize: "0.82rem", fontWeight: 600, marginBottom: 12 }}>
                      Testing gate to advance: {p.gate}
                    </div>
                  )}
                  {p.link && (
                    <div>
                      <Link href={p.link.href} style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>
                        {p.link.label} →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "40px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Also in the ACL hub</div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>ACL Rehab overview →</Link>
              <Link href="/acl-rehab/return-to-sport-testing" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>Return-to-sport testing →</Link>
              <Link href="/acl-rehab/prehab" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>ACL Prehab →</Link>
              <Link href="/performance-programs" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>Performance programs →</Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)", textAlign: "center" }}>
          <div style={{ maxWidth: 540, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,4.5vw,3.4rem)", color: "#fff", lineHeight: 0.95, marginBottom: 20 }}>
              Want to know where you're at?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 28 }}>
              Initial Assessment $145. We look at where you are in your rehab and what it will take to get where you need to go.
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
