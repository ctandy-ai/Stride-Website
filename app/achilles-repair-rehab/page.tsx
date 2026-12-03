"use client";
import ReconstructionTemplate from "@/components/sections/ReconstructionTemplate";
import type { ReconPhase, ReconFAQ } from "@/components/sections/ReconstructionTemplate";

const phases: ReconPhase[] = [
  {
    phase: "Phase 1",
    title: "Boot and protected weight-bearing",
    typically: "weeks 0–8",
    what: "Non-weight-bearing initially, progressing to weight-bearing in a boot. Ankle pump exercises, knee and hip strengthening continue from day one. The repaired tendon is protected from stretch and load in this phase. Pool walking is often introduced from weeks 4–6. [CHRIS TO CONFIRM timing]",
    gate: "Weight-bearing in boot without pain, cleared by surgeon [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 2",
    title: "Out of the boot, building calf strength",
    typically: "weeks 8–16",
    what: "Graduated transition from boot to shoes. Double-leg then single-leg calf raises, starting on flat ground and progressing to a step edge for range. This is the phase where re-rupture risk is highest — load is built systematically and not rushed. Stationary bike and swimming continue.",
    gate: "Single-leg calf raise on a step, 10 repetitions without difficulty [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 3",
    title: "Running and impact preparation",
    typically: "weeks 16–28",
    what: "Straight-line jogging introduced when calf strength is adequate. Running volume and pace build progressively. Hops, skips and jumps are introduced before cutting and direction changes. Calf strength is tested regularly throughout this phase.",
    gate: "Calf strength >80% of opposite leg, hop symmetry assessed [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 4",
    title: "Return to sport",
    typically: "weeks 28–52",
    what: "Sport-specific training, including sprinting, cutting and sport contacts. Final return-to-sport testing before clearance to full competition. Achilles repair rehab is longer than most — a full year to return to competitive sport is common and normal. [CHRIS TO CONFIRM]",
    gate: "Return-to-sport testing passed: calf strength, hop tests and sport-specific tasks [CHRIS TO CONFIRM]",
  },
];

const faqs: ReconFAQ[] = [
  {
    q: "How long does Achilles repair rehab typically take?",
    a: "Return to competitive sport after Achilles repair typically takes 9–12 months, sometimes longer for high-impact sports. This is one of the longer rehab timelines we deal with, and the progression through phases depends on how the calf and tendon respond to load. Clearance is based on testing, not the calendar. [CHRIS TO CONFIRM]",
  },
  {
    q: "Is the risk of re-rupture higher after repair?",
    a: "Re-rupture is a real risk during rehab, which is why the loading of the tendon is carefully progressed and not rushed. Getting out of a boot and back to running too quickly is the most common way re-rupture happens. We manage load throughout the whole program. [CHRIS TO CONFIRM for clinical accuracy]",
  },
  {
    q: "Can I swim or cycle while my Achilles is recovering?",
    a: "Pool walking and swimming are usually possible from around weeks 4–6 when wound healing allows. Stationary cycling in a boot begins around the same time. These let you maintain cardiovascular fitness without loading the repair. [CHRIS TO CONFIRM timing]",
  },
  {
    q: "I'm a runner. Will I be able to run at the same level after repair?",
    a: "Many athletes return to their previous level of running and sport after Achilles repair. The timeline is long and the progression through the later phases of rehab needs to be methodical. We track calf strength and tendon response throughout to make sure you're building on a solid base. [CHRIS TO CONFIRM]",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physiotherapy",
      name: "Stride Sports Physio & Performance",
      url: "https://www.stridephysiohealth.com.au",
      telephone: "+61483918427",
      address: { "@type": "PostalAddress", streetAddress: "13-15 Puckle Street", addressLocality: "Moonee Ponds", addressRegion: "VIC", postalCode: "3039", addressCountry: "AU" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function AchillesRepairRehab() {
  return (
    <ReconstructionTemplate
      h1="Achilles Repair Rehab."
      intro="A ruptured Achilles is one of the more serious injuries an athlete can have. After surgical repair, the tendon needs a carefully staged program — protecting it early, then progressively loading it through calf strengthening, running and sport-specific work before formal testing tells you it's ready. The timeline is long. We manage it properly so you don't cut corners and end up back at the start."
      whoItsFor="This program is for athletes who have had Achilles tendon repair surgery after a complete rupture. We work with AFL, soccer, netball and basketball athletes, as well as runners and recreational athletes who want to get back to full activity. Achilles repair rehab is typically longer than other reconstruction programs — we set that expectation from the first session and build a program that gets you there systematically."
      phases={phases}
      whileRehabbing="Your calf and Achilles need protection, but the rest of your body doesn't. Knee, hip and core strengthening starts immediately. Pool walking and stationary cycling maintain cardiovascular fitness from early in the program. Upper body training continues throughout. Athletes who stay active through rehab come back in noticeably better condition than those who stop completely — and their calf strength often builds faster when the rest of their body is loaded."
      faqs={faqs}
      relatedLinks={[
        { href: "/achilles-rehab", label: "Achilles tendinopathy (non-surgical)" },
        { href: "/acl-rehab", label: "ACL rehab" },
        { href: "/performance-programs", label: "Performance programs" },
        { href: "/refer", label: "For surgeons and GPs" },
      ]}
      schemaJson={schema}
    />
  );
}
