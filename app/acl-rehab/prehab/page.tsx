"use client";
import Link from "next/link";
import BookingModal from "@/components/BookingModal";

function openModal() {
  if (typeof (window as any).openModal === "function") (window as any).openModal();
}

export default function ACLPrehab() {
  return (
    <>
      <div style={{ paddingTop: 66 }}>
        <section style={{ background: "var(--navy)", padding: "72px var(--px) 56px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", textDecoration: "none" }}>ACL Rehab</Link>
              <span style={{ color: "rgba(255,255,255,0.25)" }}>›</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem" }}>Prehab</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.8rem,6.5vw,5rem)", lineHeight: 0.95, letterSpacing: "0.02em", color: "#fff", marginBottom: 24 }}>
              ACL Prehab.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.05rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 32 }}>
              If you&rsquo;ve torn your ACL and surgery is planned, the weeks before your operation
              are not wasted time. Getting your knee as strong as possible before surgery typically
              improves how you recover after it. [CHRIS TO CONFIRM general claim]
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={openModal}>Book my assessment →</button>
              <Link href="/acl-rehab" className="btn btn-white" style={{ textDecoration: "none" }}>ACL Rehab overview →</Link>
            </div>
          </div>
        </section>

        {/* Why prehab */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.2rem)", color: "#fff", marginBottom: 24, lineHeight: 1 }}>
              Why it matters.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 660 }}>
              {[
                {
                  heading: "You start post-op in a better position",
                  body: "After ACL reconstruction, quad strength drops significantly. If you go into surgery with more quad strength, the starting point post-op is higher. Athletes who do prehab typically reach their strength targets in Phase 2 faster than those who don't. [CHRIS TO CONFIRM]",
                },
                {
                  heading: "Swelling and range of motion are managed before surgery",
                  body: "Operating on a swollen knee with restricted range of motion is not ideal. Prehab includes reducing swelling and regaining as much extension and flexion as possible before the date.",
                },
                {
                  heading: "You learn the exercises before you need them",
                  body: "The quad sets, straight-leg raises and early post-op exercises are much easier to do correctly when you've been shown and practiced them before surgery — not while dealing with post-op pain and anaesthesia grogginess.",
                },
                {
                  heading: "The rest of your body stays conditioned",
                  body: "Prehab keeps your hip and glute strength up and maintains cardiovascular fitness. That carries over directly to how you're able to train in the early post-op weeks.",
                },
              ].map(({ heading, body }) => (
                <div key={heading} style={{ borderLeft: "3px solid var(--blue)", paddingLeft: 20 }}>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 8 }}>{heading}</div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.93rem", lineHeight: 1.75 }}>{body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What prehab involves */}
        <section style={{ background: "var(--navy)", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4.5vw,3.2rem)", color: "#fff", marginBottom: 24, lineHeight: 1 }}>
              What it involves.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.95rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 24 }}>
              Prehab typically runs for 4–8 weeks before surgery, depending on your surgery date and what state your knee is in when you first come in. [CHRIS TO CONFIRM] If surgery is booked quickly, we work with the time available.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
              {[
                { label: "Swelling management", detail: "Ice, compression and gentle movement to reduce effusion before surgery." },
                { label: "Quad activation", detail: "Quad sets and straight-leg raises — the exercises you'll need post-op, practiced before." },
                { label: "Strength building", detail: "Leg press, step-ups and split squats within comfortable range. Goal is to maximise pre-op strength. [CHRIS TO CONFIRM]" },
                { label: "Hip and glute strength", detail: "Often neglected but important for protecting the knee post-op during early rehab." },
                { label: "Range of motion", detail: "Regaining full extension and as much flexion as comfortable. Surgery outcomes are typically better when the knee goes in with good range of motion. [CHRIS TO CONFIRM]" },
                { label: "Fitness maintenance", detail: "Bike, pool or other conditioning to stay fit before the post-op period where activity is restricted." },
              ].map(({ label, detail }) => (
                <div key={label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "18px 16px" }}>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 6, fontSize: "0.92rem" }}>{label}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.84rem", lineHeight: 1.65 }}>{detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What if surgery is soon */}
        <section style={{ background: "#0a1927", padding: "48px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#fff", marginBottom: 16, lineHeight: 1 }}>
              What if surgery is in a few weeks?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.95rem", lineHeight: 1.78, maxWidth: 620 }}>
              Even a short prehab window is worth using. Two to three weeks of focused work
              on swelling, extension and quad activation makes a difference to how you start post-op.
              Book an assessment now and we&rsquo;ll build a program around your surgery date.
            </p>
          </div>
        </section>

        {/* Related */}
        <section style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "36px var(--px)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Also in the ACL hub</div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>ACL Rehab overview →</Link>
              <Link href="/acl-rehab/week-by-week" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>Week by week →</Link>
              <Link href="/acl-rehab/return-to-sport-testing" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>Return-to-sport testing →</Link>
              <Link href="/refer" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>For surgeons and GPs →</Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)", textAlign: "center" }}>
          <div style={{ maxWidth: 540, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,4.5vw,3.4rem)", color: "#fff", lineHeight: 0.95, marginBottom: 20 }}>
              Ready to start?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 28 }}>
              Initial Assessment $145. Tell us your surgery date and we&rsquo;ll build your prehab program around it.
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
