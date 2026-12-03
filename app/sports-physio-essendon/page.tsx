"use client";

import Link from "next/link";
import BookingModal from "@/components/BookingModal";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physiotherapy",
      name: "Stride Sports Physio & Performance",
      url: "https://www.stridephysiohealth.com.au",
      telephone: "+61483918427",
      address: {
        "@type": "PostalAddress",
        streetAddress: "13-15 Puckle Street",
        addressLocality: "Moonee Ponds",
        addressRegion: "VIC",
        postalCode: "3039",
        addressCountry: "AU",
      },
      areaServed: [
        { "@type": "City", name: "Essendon" },
        { "@type": "City", name: "Moonee Ponds" },
      ],
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday"], opens: "06:00", closes: "19:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "06:00", closes: "17:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "07:30", closes: "11:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:00", closes: "14:00" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How far is Stride from Essendon?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Stride is at 13-15 Puckle Street, Moonee Ponds — about 3km from Essendon centre, typically a 6-minute drive. The Route 59 tram from Essendon station area takes around 8 minutes to Moonee Ponds Junction. There is on-site parking available.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a referral for a sports physio appointment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No referral needed. You can book directly online or by calling 0483 918 427. Private health insurance is claimable on the day with HICAPS.",
          },
        },
        {
          "@type": "Question",
          name: "What happens at an Initial Assessment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Your Initial Assessment ($145) is a 45-minute session where we do a full injury history, movement screen and reach a provisional diagnosis. You leave with a written plan and a return-to-sport target — not just advice to rest.",
          },
        },
      ],
    },
  ],
};

export default function EssendonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div style={{ paddingTop: 66 }}>

        {/* Hero */}
        <section style={{ background: "var(--navy)", padding: "72px var(--px) 64px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>
              Sports physio near Essendon
            </div>
            <h1
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                lineHeight: 0.95,
                letterSpacing: "0.02em",
                color: "#fff",
                marginBottom: 24,
              }}
            >
              Sports Physio <span className="orange">Essendon.</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.1rem", lineHeight: 1.75, maxWidth: 640, marginBottom: 36 }}>
              Stride is at 13-15 Puckle Street, Moonee Ponds — a 6-minute drive or one tram
              stop from Essendon. We work with athletes from footy, netball, soccer, running and
              combat sports who want a diagnosis, a written plan and a return-to-sport date —
              not a week of rest and a vague "see how it goes".
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                className="btn btn-primary"
                onClick={() => typeof (window as any).openModal === "function" && (window as any).openModal()}
              >
                Book my assessment →
              </button>
              <a href="tel:+61483918427" className="btn btn-white" style={{ textDecoration: "none" }}>
                Call us
              </a>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem", marginTop: 14 }}>
              No referral needed · Private health claimable · Same-week appointments usually available
            </p>
          </div>
        </section>

        {/* Distance / how to get here */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
            {[
              { label: "By car", value: "~6 min", detail: "3km via Pascoe Vale Rd or Mt Alexander Rd. Free on-site parking." },
              { label: "By tram", value: "~8 min", detail: "Route 59 from Essendon area. Alight at Moonee Ponds Junction (stop 29)." },
              { label: "Address", value: "13-15 Puckle St", detail: "Moonee Ponds VIC 3039 — corner of Puckle Street." },
            ].map(({ label, value, detail }) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "24px 20px", borderTop: "3px solid var(--blue)" }}>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "1.15rem", marginBottom: 6 }}>{value}</div>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.88rem", lineHeight: 1.6 }}>{detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Sports injuries we see */}
        <section style={{ background: "var(--navy)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>What we treat</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 12, lineHeight: 1 }}>
              Sports injuries for Essendon athletes.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 36, maxWidth: 640 }}>
              Most of the athletes we see have had their injury dismissed as something to manage.
              We start with a diagnosis, then build a program around your sport and your return date.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
              {[
                { sport: "AFL & football", injuries: "ACL, hamstring, groin, ankle", href: "/acl-rehab" },
                { sport: "Soccer", injuries: "Ankle, groin, knee ligaments", href: "/ankle-rehab" },
                { sport: "Netball", injuries: "Ankle, knee, shoulder", href: "/shoulder-rehab" },
                { sport: "Running", injuries: "Achilles, shin, hip", href: "/achilles-rehab" },
                { sport: "Combat sports", injuries: "Shoulder, knee, hand, ribs", href: "/combat-sports-physio" },
                { sport: "Hip & groin", injuries: "FAI, groin strains, osteitis", href: "/hip-groin-rehab" },
              ].map(({ sport, injuries, href }) => (
                <Link key={sport} href={href} style={{ textDecoration: "none", display: "block", background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "20px", border: "1px solid rgba(255,255,255,0.07)", transition: "border-color .2s" }}>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 4 }}>{sport}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem" }}>{injuries}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ACL + reconstruction rehab — main block */}
        <section style={{ background: "rgba(27,144,245,0.08)", borderTop: "1px solid rgba(27,144,245,0.2)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>ACL & reconstruction rehab</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              ACL rehab that uses testing, not timelines.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, marginBottom: 20, maxWidth: 660 }}>
              ACL reconstruction rehab typically takes 9–12 months. The question isn't how long
              it's been — it's whether your knee actually passes the tests that predict re-injury risk.
              We use objective strength and hop testing at each milestone to tell you where you stand,
              not just when to try.
            </p>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, marginBottom: 32, maxWidth: 660 }}>
              Whether you've just had surgery or you've been stuck in a patchy rehab program,
              the{" "}
              <Link href="/acl-rehab" style={{ color: "var(--blue)" }}>
                ACL Rehab Accelerator
              </Link>{" "}
              gives you a full program, weekly gym sessions and a written plan from day one.
              Once you're back on the field, the{" "}
              <Link href="/performance-programs" style={{ color: "var(--blue)" }}>
                Return to Perform program
              </Link>{" "}
              gets your physical output back to where it was.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" className="btn btn-primary" style={{ textDecoration: "none" }}>
                ACL rehab →
              </Link>
              <Link href="/performance-programs" className="btn btn-white" style={{ textDecoration: "none" }}>
                Performance programs
              </Link>
            </div>
          </div>
        </section>

        {/* After rehab: performance */}
        <section style={{ background: "var(--navy)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>After rehab</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              Testing and performance programs.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, marginBottom: 20, maxWidth: 660 }}>
              Getting back to sport is not the finish line. The{" "}
              <Link href="/performance-programs" style={{ color: "var(--blue)" }}>
                Return to Perform program
              </Link>{" "}
              ($185 per week) is a guided, gym-based program built around your sport with objective
              testing at regular intervals to track progress. It runs alongside your season, not instead of it.
            </p>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, maxWidth: 660 }}>
              We work with athletes from AFL, soccer, netball and combat sports across Essendon and the
              inner northern suburbs. Book an Initial Assessment to find out if it's the right fit.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>How it works</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 32, lineHeight: 1 }}>
              Start here.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24, marginBottom: 40 }}>
              {[
                { step: "01", title: "Initial Assessment — $145", body: "45 minutes. Full history, movement screen and provisional diagnosis. You leave with a written plan and a target return date." },
                { step: "02", title: "Written program", body: "Every athlete leaves with a session-by-session program, not a printed sheet of generic exercises." },
                { step: "03", title: "No referral needed", body: "Book directly online or call 0483 918 427. Private health claimable on the day with HICAPS." },
              ].map(({ step, title, body }) => (
                <div key={step} style={{ borderLeft: "3px solid var(--blue)", paddingLeft: 20 }}>
                  <div style={{ color: "var(--blue)", fontFamily: "var(--font-dm-mono)", fontSize: "0.75rem", letterSpacing: "0.1em", marginBottom: 8 }}>{step}</div>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 8 }}>{title}</div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.65 }}>{body}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={() => typeof (window as any).openModal === "function" && (window as any).openModal()}>
                Book my assessment →
              </button>
              <a href="tel:+61483918427" className="btn btn-white" style={{ textDecoration: "none" }}>Call us</a>
            </div>
          </div>
        </section>

        {/* Hours */}
        <section style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "48px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff", marginBottom: 24 }}>
              Hours &amp; location.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 32 }}>
              <div>
                {[
                  { days: "Mon – Thu", hours: "6:00 am – 7:30 pm" },
                  { days: "Friday", hours: "6:00 am – 5:00 pm" },
                  { days: "Saturday", hours: "7:30 am – 11:30 am" },
                  { days: "Sunday", hours: "9:00 am – 2:00 pm (Acute Sports Injury Clinic)" },
                ].map(({ days, hours }) => (
                  <div key={days} style={{ display: "flex", justifyContent: "space-between", gap: 16, color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", marginBottom: 8 }}>
                    <span>{days}</span>
                    <span style={{ color: "rgba(255,255,255,0.5)", textAlign: "right" }}>{hours}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Address</div>
                <div style={{ color: "#fff", fontWeight: 600, marginBottom: 4 }}>13-15 Puckle Street</div>
                <div style={{ color: "rgba(255,255,255,0.6)" }}>Moonee Ponds VIC 3039</div>
                <div style={{ color: "rgba(255,255,255,0.6)", marginTop: 4 }}>6 min from Essendon · Free parking</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 32 }}>
              Questions from Essendon athletes.
            </h2>
            {[
              {
                q: "How far is Stride from Essendon?",
                a: "About 3km — typically a 6-minute drive via Pascoe Vale Road or Mt Alexander Road. The Route 59 tram from the Essendon area takes around 8 minutes to Moonee Ponds Junction. There's free on-site parking if you're driving.",
              },
              {
                q: "Do I need a referral?",
                a: "No. You can book directly online or call 0483 918 427. If you're using a Medicare Enhanced Primary Care plan you will need a GP referral for that, but most athletes pay privately and claim through private health on the day.",
              },
              {
                q: "What if I've already had surgery and I'm mid-rehab?",
                a: "That's a common starting point. The Initial Assessment looks at where you are right now — strength, range of motion, what you can and can't do — and builds a program from there. You don't have to start from scratch.",
              },
            ].map(({ q, a }) => (
              <div key={q} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 24, marginBottom: 24 }}>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", marginBottom: 10 }}>{q}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, fontSize: "0.95rem" }}>{a}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "64px var(--px)", textAlign: "center" }}>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.4rem,5vw,4rem)", color: "#fff", lineHeight: 0.95, marginBottom: 20 }}>
              Ready to get started?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 32 }}>
              Initial Assessment $145. No referral. Private health claimable same day.{" "}
              <Link href="/contact" style={{ color: "var(--blue)" }}>Find us</Link> at 13-15 Puckle Street, Moonee Ponds.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={() => typeof (window as any).openModal === "function" && (window as any).openModal()}>
                Book my assessment →
              </button>
              <a href="tel:+61483918427" className="btn btn-white" style={{ textDecoration: "none" }}>Call us</a>
            </div>
          </div>
        </section>

      </div>
      <BookingModal />
    </>
  );
}
