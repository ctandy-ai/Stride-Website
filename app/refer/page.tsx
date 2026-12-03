"use client";
import Link from "next/link";
import { useState } from "react";
import BookingModal from "@/components/BookingModal";

const CONDITIONS = [
  { label: "ACL reconstruction", href: "/acl-rehab" },
  { label: "Shoulder stabilisation (Bankart / Latarjet)", href: "/shoulder-stabilisation-rehab" },
  { label: "Ankle ligament reconstruction", href: "/ankle-ligament-reconstruction-rehab" },
  { label: "Hip arthroscopy (FAI / labral repair)", href: "/hip-arthroscopy-rehab" },
  { label: "Achilles tendon repair", href: "/achilles-repair-rehab" },
  { label: "Shoulder rehab (non-surgical)", href: "/shoulder-rehab" },
  { label: "Hamstring & lower limb rehab", href: "/hamstring-rehab" },
  { label: "Hip & groin rehab", href: "/hip-groin-rehab" },
];

const SCHEMA = {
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
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What do you send back after assessment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "After the Initial Assessment, we send the referring clinician a written summary: provisional diagnosis, identified deficits, program plan and return-to-sport target. We send updated progress reports at each phase transition and formal testing results when return-to-sport testing is completed. [CHRIS TO CONFIRM what's included in reports]",
          },
        },
        {
          "@type": "Question",
          name: "Do patients need a referral to book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Patients can book directly without a referral. If you are referring a patient, an email or phone call to the clinic is the simplest approach. We will contact the patient directly to confirm.",
          },
        },
      ],
    },
  ],
};

export default function ReferPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ referrerName: "", referrerPractice: "", referrerEmail: "", referrerPhone: "", patientName: "", patientDob: "", patientPhone: "", condition: "", notes: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("https://api.stridephysiohealth.com.au/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "refer-form", ...form }),
      });
    } catch {}
    setSubmitted(true);
  };

  const field = (name: keyof typeof form, label: string, type = "text", required = false, as?: "textarea") => (
    <div key={name} style={{ marginBottom: 16 }}>
      <label style={{ display: "block", color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", marginBottom: 6 }}>
        {label}{required && <span style={{ color: "var(--blue)" }}> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea
          value={form[name]}
          onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
          rows={4}
          style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, padding: "12px 14px", color: "#fff", fontSize: "0.92rem", fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }}
        />
      ) : (
        <input
          type={type}
          required={required}
          value={form[name]}
          onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
          style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, padding: "12px 14px", color: "#fff", fontSize: "0.92rem", fontFamily: "inherit", boxSizing: "border-box" }}
        />
      )}
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <div style={{ paddingTop: 66 }}>

        {/* Hero */}
        <section style={{ background: "var(--navy)", padding: "72px var(--px) 56px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>For surgeons and GPs</div>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.8rem,6.5vw,5rem)", lineHeight: 0.95, letterSpacing: "0.02em", color: "#fff", marginBottom: 24 }}>
              Refer a patient.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.05rem", lineHeight: 1.78, maxWidth: 640 }}>
              We provide structured, testing-based rehabilitation for athletes after surgical reconstruction.
              You&rsquo;ll receive a written assessment summary, progress updates at each phase and
              formal testing results before return-to-sport clearance. [CHRIS TO CONFIRM what reports include]
            </p>
          </div>
        </section>

        {/* How to refer */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>How to refer</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 24, lineHeight: 1 }}>
              Three ways to refer.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20, marginBottom: 32 }}>
              {[
                {
                  method: "Email",
                  value: "info@stridephysiohealth.com.au", // [CHRIS TO CONFIRM — use a specific referral email?]
                  detail: "Include patient name, contact number, diagnosis and surgery date if applicable.",
                },
                {
                  method: "Phone",
                  value: "0483 918 427",
                  detail: "Call during clinic hours. We&rsquo;ll take the referral details and contact the patient directly.",
                },
                {
                  method: "Fax",
                  value: "[CHRIS TO CONFIRM]",
                  detail: "Fax referral letters with patient details and clinical summary.",
                },
              ].map(({ method, value, detail }) => (
                <div key={method} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "24px 20px", borderTop: "3px solid var(--blue)" }}>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{method}</div>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 8, fontSize: "1rem" }}>{value}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: 1.65 }} dangerouslySetInnerHTML={{ __html: detail }} />
                </div>
              ))}
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.82rem" }}>
              Patients can also book directly without a referral — see the online booking form.
            </p>
          </div>
        </section>

        {/* What we send back */}
        <section style={{ background: "var(--navy)", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>What we send back</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 24, lineHeight: 1 }}>
              Progress reporting.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 660 }}>
              {[
                { label: "Initial Assessment summary", detail: "Written report after the first session: diagnosis, identified deficits, program plan and return-to-sport target. [CHRIS TO CONFIRM]" },
                { label: "Phase transition reports", detail: "Progress update at each phase transition — what testing was completed, results and what the next phase looks like. [CHRIS TO CONFIRM]" },
                { label: "Return-to-sport testing results", detail: "Formal testing results (strength symmetry, hop tests, sport-specific tasks) with clearance recommendation. [CHRIS TO CONFIRM]" },
                { label: "Direct communication", detail: "Call or email the clinic at any time for a progress update. We&rsquo;re available during clinic hours: Mon–Thu 6am–7:30pm, Fri 6am–5pm, Sat 7:30–11:30am." },
              ].map(({ label, detail }) => (
                <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--blue)", flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div>
                    <div style={{ color: "#fff", fontWeight: 700, marginBottom: 4, fontSize: "0.95rem" }}>{label}</div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.88rem", lineHeight: 1.65 }}>{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conditions */}
        <section style={{ background: "#0a1927", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>Conditions we see</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 24, lineHeight: 1 }}>
              Surgical and non-surgical.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12 }}>
              {CONDITIONS.map(({ label, href }) => (
                <Link key={label} href={href} style={{ textDecoration: "none", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "16px 18px", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <span style={{ color: "#fff", fontSize: "0.92rem", fontWeight: 600 }}>{label}</span>
                  <span style={{ color: "var(--blue)" }}>→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Team background */}
        <section style={{ background: "var(--navy)", padding: "56px var(--px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>The team</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 20, lineHeight: 1 }}>
              Background.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "0.97rem", lineHeight: 1.78, maxWidth: 640, marginBottom: 16 }}>
              Across our team, we hold qualifications in sports physiotherapy and have worked in NRL, AFL
              and community sport environments. The frameworks we apply to reconstruction rehab — phase-based
              progressions, objective strength and hop testing, sport-specific return-to-sport criteria —
              are informed by that experience and current evidence. [CHRIS TO CONFIRM team quals and what to include]
            </p>
            <Link href="/about" style={{ color: "var(--blue)", fontWeight: 700, fontSize: "0.9rem" }}>
              About the team →
            </Link>
          </div>
        </section>

        {/* Referral form */}
        <section style={{ background: "#0a1927", padding: "64px var(--px)" }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <div className="ey ey-blue" style={{ marginBottom: 16 }}>Online referral</div>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", marginBottom: 8, lineHeight: 1 }}>
              Refer online.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", marginBottom: 32 }}>
              We&rsquo;ll contact your patient within 1 business day to confirm and book. [CHRIS TO CONFIRM response time]
            </p>
            {submitted ? (
              <div style={{ background: "rgba(27,144,245,0.1)", border: "1px solid rgba(27,144,245,0.3)", borderRadius: 10, padding: "32px 24px", textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>✅</div>
                <div style={{ color: "#fff", fontWeight: 700, marginBottom: 8 }}>Referral received</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>We&rsquo;ll contact your patient within 1 business day.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Your details</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 0 }}>
                  <div>{field("referrerName", "Your name", "text", true)}</div>
                  <div>{field("referrerPractice", "Practice / Hospital", "text", true)}</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>{field("referrerEmail", "Email", "email", true)}</div>
                  <div>{field("referrerPhone", "Phone", "tel")}</div>
                </div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", fontFamily: "var(--font-dm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, marginTop: 8 }}>Patient details</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>{field("patientName", "Patient name", "text", true)}</div>
                  <div>{field("patientPhone", "Patient phone", "tel", true)}</div>
                </div>
                {field("patientDob", "Date of birth", "date")}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", marginBottom: 6 }}>Condition / surgery <span style={{ color: "var(--blue)" }}>*</span></label>
                  <select
                    required
                    value={form.condition}
                    onChange={e => setForm(f => ({ ...f, condition: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7, padding: "12px 14px", color: "#fff", fontSize: "0.92rem", fontFamily: "inherit", boxSizing: "border-box" }}
                  >
                    <option value="">Select…</option>
                    {CONDITIONS.map(c => <option key={c.label} value={c.label}>{c.label}</option>)}
                    <option value="Other">Other</option>
                  </select>
                </div>
                {field("notes", "Clinical notes / surgery date", "text", false, "textarea")}
                <button type="submit" className="btn btn-primary" style={{ width: "100%", cursor: "pointer" }}>
                  Submit referral →
                </button>
                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", textAlign: "center", marginTop: 12 }}>
                  Or email directly: info@stridephysiohealth.com.au · 0483 918 427
                </p>
              </form>
            )}
          </div>
        </section>

      </div>
      <BookingModal />
    </>
  );
}
