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
        { "@type": "City", name: "Ascot Vale" },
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
          name: "How far is Stride from Ascot Vale?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Stride is at 13-15 Puckle Street, Moonee Ponds — about 3.5km from Ascot Vale, typically a 6-minute drive. It's also walkable or a short ride along the Maribyrnong Trail or Union Road. Free on-site parking is available.",
          },
        },
        {
          "@type": "Question",
          name: "Can I be treated for a footy injury without a referral?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. No referral needed to book a sports physio appointment. Call 0483 918 427 or book online. Private health insurance is claimable on the day with HICAPS.",
          },
        },
        {
          "@type": "Question",
          name: "What is the Sunday Acute Sports Injury Clinic?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Sunday clinic (9am–2pm) is for injuries that happened over the weekend — the kind you'd normally wait until Monday to get seen. Same-day assessment, no referral. Walk-ins accepted.",
          },
        },
      ],
    },
  ],
};

export default function AscotValePage() {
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
              Sports physio near Ascot Vale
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
              Sports Physio <span className="orange">Ascot Vale.</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.1rem", lineHeight: 1.75, maxWidth: 640, marginBottom: 36 }}>
              Stride is at 13-15 Puckle Street, Moonee Ponds — a 6-minute drive from Ascot Vale.
              We work with footballers, netballers, runners and combat sports athletes who've had
              an injury and want to know exactly what it is, what the program looks like and
              when they can play again.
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

        {/* Distance */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
            {[
              { label: "By car", value: "~6 min", detail: "3.5km via Mt Alexander Rd or Racecourse Rd. Free on-site parking." },
              { label: "By bike", value: "~12 min", detail: "Flat ride along Union Rd or via the Maribyrnong River Trail. Bike parking available." },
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

        {/* Sports injuries */}
        <section style={{ background: "var(--navy)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>What we treat</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 12, lineHeight: 1 }}>
              Sports injuries for Ascot Vale athletes.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 36, maxWidth: 640 }}>
              We focus on competitive athletes — the people who want to play again, not just be comfortable.
              Clearance to return is based on testing, not how long it's been.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
              {[
                { sport: "AFL & football", injuries: "ACL, hamstring, groin, ankle", href: "/acl-rehab" },
                { sport: "Netball", injuries: "Ankle, knee, shoulder, finger", href: "/shoulder-rehab" },
                { sport: "Soccer", injuries: "Ankle, knee, groin, hamstring", href: "/ankle-rehab" },
                { sport: "Running", injuries: "Shin, achilles, hip, knee", href: "/achilles-rehab" },
                { sport: "Hamstring injuries", injuries: "Grade I–III, return to sprint", href: "/hamstring-rehab" },
                { sport: "Combat sports", injuries: "Shoulder, ribs, hand, knee", href: "/combat-sports-physio" },
              ].map(({ sport, injuries, href }) => (
                <Link key={sport} href={href} style={{ textDecoration: "none", display: "block", background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "20px", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 4 }}>{sport}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem" }}>{injuries}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ACL + reconstruction */}
        <section style={{ background: "rgba(27,144,245,0.08)", borderTop: "1px solid rgba(27,144,245,0.2)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>ACL & reconstruction rehab</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              ACL rehab with objective milestones.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, marginBottom: 20, maxWidth: 660 }}>
              ACL reconstruction rehab typically takes 9–12 months, but the number that matters
              isn't the months — it's whether you pass the strength and hop tests that show your
              knee is ready. We track those numbers from day one and use them to tell you clearly
              where you are at each stage.
            </p>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, marginBottom: 32, maxWidth: 660 }}>
              The{" "}
              <Link href="/acl-rehab" style={{ color: "var(--blue)" }}>
                ACL Rehab Accelerator
              </Link>{" "}
              is a full program with weekly gym sessions, a written plan and testing at each milestone.
              After clearance, the{" "}
              <Link href="/performance-programs" style={{ color: "var(--blue)" }}>
                Return to Perform program
              </Link>{" "}
              rebuilds your output for your sport.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/acl-rehab" className="btn btn-primary" style={{ textDecoration: "none" }}>ACL rehab →</Link>
              <Link href="/performance-programs" className="btn btn-white" style={{ textDecoration: "none" }}>Performance programs</Link>
            </div>
          </div>
        </section>

        {/* After rehab */}
        <section style={{ background: "var(--navy)", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>After rehab</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              Performance testing and programs.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, maxWidth: 660 }}>
              The{" "}
              <Link href="/performance-programs" style={{ color: "var(--blue)" }}>
                Return to Perform program
              </Link>{" "}
              ($185 per week) is a guided gym-based program that runs alongside your season.
              Regular testing benchmarks show where you are physically so you can train with
              numbers, not guesswork. It's designed for athletes coming back from injury who
              want to return to full output — not just to participation.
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
                { step: "01", title: "Initial Assessment — $145", body: "45 minutes. We screen your movement, work out what's actually going on and give you a written plan with a return-to-sport target before you leave." },
                { step: "02", title: "Written program", body: "Every athlete gets a session-by-session program. No printed handout with circles on diagrams." },
                { step: "03", title: "No referral. Private health OK.", body: "Book online or call 0483 918 427. We process private health on the day with HICAPS. Medicare EPC plans also accepted." },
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
                <div style={{ color: "rgba(255,255,255,0.6)", marginTop: 4 }}>6 min from Ascot Vale · Free parking</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 32 }}>
              Questions from Ascot Vale athletes.
            </h2>
            {[
              {
                q: "How far is Stride from Ascot Vale?",
                a: "About 3.5km — typically a 6-minute drive via Mt Alexander Road or Racecourse Road. If you're cycling, it's a flat 10-12 minute ride along Union Road or the Maribyrnong Trail. Free on-site parking if you're driving.",
              },
              {
                q: "Can I come in with a weekend football injury?",
                a: "Yes. The Sunday Acute Sports Injury Clinic runs 9am–2pm and is for exactly this situation — injuries from Saturday or Sunday matches where you don't want to wait until Monday. Walk-ins are accepted.",
              },
              {
                q: "I've been told I need an ACL reconstruction. Can you help before surgery?",
                a: "Pre-surgical rehab ('prehab') is worth doing. Athletes who build up quadriceps strength before reconstruction typically have better outcomes after it. We assess where you are now and build a program for the weeks before your surgery date.",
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
