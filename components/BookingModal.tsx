"use client";
import { LEAD_ENDPOINT } from "@/lib/api";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fireGtag, CONV, pushDataLayerEvent } from "@/lib/conversions";

type Step = 1 | 2 | 3 | "done";

interface FormData {
  sport: string;
  injury: string;
  duration: string;
  notes: string;
  urgency: string;
  prog: string;
  name: string;
  phone: string;
  email: string;
}

function getUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'];
  const result: Record<string, string> = {};
  keys.forEach(k => { const v = params.get(k); if (v) result[k] = v; });
  // Also check sessionStorage for previously captured UTMs (handles multi-page journeys)
  try {
    const stored = JSON.parse(sessionStorage.getItem('stride_utms') || '{}');
    return { ...stored, ...result }; // URL params override stored
  } catch { return result; }
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>({
    sport: "", injury: "", duration: "", notes: "", urgency: "", prog: "", name: "", phone: "", email: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [consentMarketing, setConsentMarketing] = useState(false);

  // Capture UTMs into sessionStorage on mount so they persist across page navigation
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const keys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'];
      const fresh: Record<string,string> = {};
      keys.forEach(k => { const v = params.get(k); if (v) fresh[k] = v; });
      if (Object.keys(fresh).length > 0) {
        const existing = JSON.parse(sessionStorage.getItem('stride_utms') || '{}');
        sessionStorage.setItem('stride_utms', JSON.stringify({ ...existing, ...fresh }));
      }
    } catch {}
  }, []);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleClose = () => { setOpen(false); setStep(1); };

    // Listen for modal open via DOM (from other components)
    const observer = new MutationObserver(() => {
      const modal = document.getElementById("modal");
      if (modal?.classList.contains("open")) {
        setOpen(true);
        modal.classList.remove("open");
      }
    });
    const modal = document.getElementById("modal-trigger");
    if (modal) observer.observe(modal, { attributes: true });

    window.addEventListener("openModal", handleOpen);
    window.addEventListener("closeModal", handleClose);
    return () => {
      window.removeEventListener("openModal", handleOpen);
      window.removeEventListener("closeModal", handleClose);
      observer.disconnect();
    };
  }, []);

  // Expose openModal globally
  useEffect(() => {
    (window as any).openModal = () => {
      setOpen(true);
    };
    (window as any).closeModal = () => { setOpen(false); setStep(1); };
  }, []);

  const pick = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const step1Valid = formData.sport && formData.injury && formData.duration;
  const step2Valid = formData.urgency && formData.prog;
  const step3Valid = formData.name && formData.phone && formData.email;

  const submitForm = async () => {
    if (!step3Valid) return;
    if (honeypot !== '') return; // honeypot triggered
    setSubmitting(true);
    const utms = getUtmParams();
    const payload = JSON.stringify({
      source: "booking-modal",
      ...formData,
      ...utms,
      hp: honeypot,
      consent_marketing: consentMarketing,
      consent_marketing_at: consentMarketing ? new Date().toISOString() : null,
    });
    try {
      await fetch(`${LEAD_ENDPOINT}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
      });
    } catch {
      // API unreachable — save locally so the lead isn't lost
      try {
        const saved = JSON.parse(localStorage.getItem("stride_unsent_leads") || "[]");
        saved.push({ ...JSON.parse(payload), saved_at: new Date().toISOString() });
        localStorage.setItem("stride_unsent_leads", JSON.stringify(saved));
      } catch { /* localStorage unavailable, nothing more we can do */ }
    }
    // Push lead form event to GTM dataLayer — GTM fires the Google Ads conversion tag
    pushDataLayerEvent(CONV.leadForm, { value: 1.0, currency: "AUD" });
    setStep("done");
    setSubmitting(false);
  };

  const sportOpts = [
    { ico: "🏉", label: "AFL / Rugby" },
    { ico: "🏐", label: "Netball" },
    { ico: "⚽", label: "Soccer / Football" },
    { ico: "🏃", label: "Running / Other" },
  ];
  const injuryOpts = [
    { ico: "🦵", label: "Lower limb" },
    { ico: "💪", label: "Upper limb" },
    { ico: "🔙", label: "Back / Spine" },
    { ico: "❓", label: "Not sure yet" },
  ];
  const durationOpts = [
    { ico: "⚡", label: "Under 2 weeks" },
    { ico: "📆", label: "2-6 weeks" },
    { ico: "⏳", label: "6+ weeks" },
  ];
  const urgencyOpts = [
    { ico: "⚡", label: "ASAP - season / match deadline", full: true },
    { ico: "📅", label: "This week" },
    { ico: "🗓", label: "Next 2 weeks" },
  ];
  const progOpts = [
    { ico: "🏋️", label: "Rehab Accelerator - full program" },
    { ico: "📋", label: "Single consultation first" },
  ];

  const overlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) { setOpen(false); setStep(1); }
  };

  const stepLabels: Record<Step, string> = {
    1: "Step 1 of 3",
    2: "Step 2 of 3",
    3: "Step 3 of 3",
    done: "",
  };
  const stepHeadings: Record<Step, string> = {
    1: "What's the injury?",
    2: "When do you need to be back?",
    3: "Your details",
    done: "",
  };
  const stepSubs: Record<Step, string> = {
    1: "Tell us what brought you in - we'll match you with the right physio.",
    2: "We'll make sure we can meet your timeline.",
    3: "We'll confirm your appointment within 2 hours.",
    done: "",
  };

  const btnBase: React.CSSProperties = {
    width: "100%",
    background: "var(--blue)",
    color: "#fff",
    border: "none",
    padding: "16px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: 16,
    transition: "background .2s",
  };
  const btnDisabled: React.CSSProperties = { ...btnBase, background: "#ccc", cursor: "not-allowed" };
  const optBase: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 10, border: "2px solid #E8E6E0",
    borderRadius: 8, padding: "12px 16px", cursor: "pointer", transition: "all .2s",
    background: "#fff", width: "100%", textAlign: "left", marginBottom: 8,
  };
  const optSelected: React.CSSProperties = { ...optBase, borderColor: "var(--blue)", background: "rgba(27,144,245,0.06)" };

  const renderOpts = (field: keyof FormData, opts: { ico: string; label: string; full?: boolean }[]) => (
    <div style={{ marginBottom: 16 }}>
      {opts.map((o) => (
        <button
          key={o.label}
          style={formData[field] === o.label ? optSelected : optBase}
          onClick={() => pick(field, o.label)}
        >
          <span style={{ fontSize: "1.2rem" }}>{o.ico}</span>
          <span style={{ fontWeight: 500 }}>{o.label}</span>
        </button>
      ))}
    </div>
  );

  if (!open) return null;

  return (
    <div
      onClick={overlayClick}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(4px)", zIndex: 900, display: "flex",
        alignItems: "center", justifyContent: "center", padding: 20,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        style={{
          background: "#fff", borderRadius: 16, padding: 32, maxWidth: 480,
          width: "100%", maxHeight: "90vh", overflowY: "auto", position: "relative",
        }}
      >
        <button
          onClick={() => { setOpen(false); setStep(1); }}
          style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: "1.2rem", cursor: "pointer", color: "#666" }}
        >
          ✕
        </button>

        {step !== "done" && (
          <>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--blue)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
              {stepLabels[step]}
            </div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy)", marginBottom: 6 }}>
              {stepHeadings[step]}
            </h3>
            <p style={{ color: "#7A8F9E", marginBottom: 20, fontSize: "0.95rem" }}>
              {stepSubs[step]}
            </p>
            {/* Dots */}
            <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
              {([1, 2, 3] as const).map((n) => (
                <div key={n} style={{
                  width: 24, height: 6, borderRadius: 3,
                  background: (typeof step === "number" && step >= n) ? "var(--blue)" : "#E8E6E0",
                  transition: "background .3s",
                }} />
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 8, color: "var(--navy)" }}>Your sport</label>
            {renderOpts("sport", sportOpts)}
            <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 8, color: "var(--navy)" }}>Injury area</label>
            {renderOpts("injury", injuryOpts)}
            <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 8, marginTop: 4, color: "var(--navy)" }}>How long has it been going on?</label>
            {renderOpts("duration", durationOpts)}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 6, color: "var(--navy)" }}>Briefly, what's going on? <span style={{ fontWeight: 400, color: "var(--muted)" }}>(optional)</span></label>
              <textarea
                placeholder="e.g. Rolled my ankle at training, can't put full weight on it yet"
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                rows={3}
                style={{ width: "100%", border: "2px solid #E8E6E0", borderRadius: 8, padding: "12px 14px", fontSize: "0.95rem", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }}
              />
            </div>
            <button
              style={step1Valid ? btnBase : btnDisabled}
              disabled={!step1Valid}
              onClick={() => step1Valid && setStep(2)}
            >
              Continue →
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 8, color: "var(--navy)" }}>How urgent?</label>
            {renderOpts("urgency", urgencyOpts)}
            <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 8, color: "var(--navy)" }}>Program</label>
            {renderOpts("prog", progOpts)}
            <button style={step2Valid ? btnBase : btnDisabled} disabled={!step2Valid} onClick={() => step2Valid && setStep(3)}>
              Continue →
            </button>
            <button onClick={() => setStep(1)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", marginTop: 12, display: "block" }}>← Back</button>
          </>
        )}

        {step === 3 && (
          <>
            {(["name", "phone", "email"] as const).map((field) => (
              <div key={field} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: "0.85rem", fontWeight: 700, display: "block", marginBottom: 6, color: "var(--navy)", textTransform: "capitalize" }}>
                  {field === "phone" ? "Mobile number" : field === "email" ? "Email address" : "Your name"}
                </label>
                <input
                  type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                  placeholder={field === "phone" ? "04xx xxx xxx" : field === "email" ? "you@email.com" : "First name"}
                  value={formData[field]}
                  onChange={(e) => setFormData((prev) => ({ ...prev, [field]: e.target.value }))}
                  style={{ width: "100%", border: "2px solid #E8E6E0", borderRadius: 8, padding: "12px 14px", fontSize: "1rem", outline: "none" }}
                />
              </div>
            ))}
            {/* Honeypot — hidden from users, catches bots */}
            <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
            {/* Marketing consent */}
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', marginBottom: 12 }}>
              <input
                type="checkbox"
                checked={consentMarketing}
                onChange={e => setConsentMarketing(e.target.checked)}
                style={{ marginTop: 2, flexShrink: 0 }}
              />
              Send me training tips and updates from Stride (unsubscribe any time)
            </label>
            <button
              style={step3Valid && !submitting ? btnBase : btnDisabled}
              disabled={!step3Valid || submitting}
              onClick={submitForm}
            >
              {submitting ? "Submitting..." : "Submit my details →"}
            </button>
            <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 8 }}>Your details are never shared or sold. We&apos;ll only contact you about your booking.</p>
            <button onClick={() => setStep(2)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", marginTop: 8, display: "block" }}>← Back</button>
          </>
        )}

        {step === "done" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: 12 }}>✅</div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy)", marginBottom: 8 }}>Ready to book.</h3>
            <p style={{ color: "#7A8F9E", marginBottom: 24 }}>Choose how you&apos;d like to confirm your appointment:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a
                href="https://stride-physiotherapy-and-health-group.au1.cliniko.com/bookings?business_id=76801"
                target="_blank"
                style={{ background: "var(--blue)", color: "#fff", padding: "16px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: "1rem", textAlign: "center" }}
                onClick={() => {
                  fireGtag(CONV.clinikoClick, { value: 145.0, currency: "AUD", transport_type: "beacon" });
                }}
              >
                📅 &nbsp;Book your initial consultation
              </a>
              <a
                href="tel:+61483918427"
                style={{ border: "2px solid #E8E6E0", color: "var(--navy)", padding: "14px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: "0.95rem", textAlign: "center" }}
                onClick={() => fireGtag(CONV.phoneCall)}
              >
                📞 &nbsp;Call us: 0483 918 427
              </a>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 4 }}>Our team will confirm your appointment and answer any questions before your first session.</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
