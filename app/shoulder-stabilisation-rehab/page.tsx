"use client";
import ReconstructionTemplate from "@/components/sections/ReconstructionTemplate";
import type { ReconPhase, ReconFAQ } from "@/components/sections/ReconstructionTemplate";

const phases: ReconPhase[] = [
  {
    phase: "Phase 1",
    title: "Protect the repair",
    typically: "weeks 1–6",
    what: "Arm rested in a sling. Gentle pendulum exercises and hand/wrist movements keep circulation going without stressing the repair. No active shoulder movement until cleared by your surgeon.",
    gate: "Surgeon clearance to begin active movement [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 2",
    title: "Regain range of motion",
    typically: "weeks 6–12",
    what: "Gradual active-assisted and then active shoulder movement in safe ranges. Rotator cuff activation begins. Pain and swelling should be settling. Sleeping position and daily tasks reviewed.",
    gate: "Full range of motion with no pain at end range [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 3",
    title: "Build shoulder strength",
    typically: "weeks 12–20",
    what: "Progressive resistance work for the rotator cuff and scapular stabilisers. Sport-specific movement patterns introduced. Overhead athletes start controlled reaching work. No throwing or contact yet.",
    gate: "Shoulder strength symmetry >80% compared to opposite side [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 4",
    title: "Return to sport preparation",
    typically: "weeks 20–32",
    what: "Sport-specific drills: throwing progressions for overhead athletes, tackle preparation for contact sports. Load is built gradually and monitored. Contact training is introduced at the end of this phase.",
    gate: "Strength symmetry >90%, sport-specific tasks completed at full speed [CHRIS TO CONFIRM]",
  },
];

const faqs: ReconFAQ[] = [
  {
    q: "How long does shoulder reconstruction rehab typically take?",
    a: "Return to contact sport typically takes 6–9 months after Bankart repair or Latarjet procedure, depending on the surgery and sport. Overhead athletes such as swimmers and tennis players may take longer. These are typical ranges — clearance is based on testing, not a fixed date. [CHRIS TO CONFIRM]",
  },
  {
    q: "Can I still train the rest of my body while my shoulder is immobilised?",
    a: "Yes. Lower body and core training can usually continue from early in rehab, adapted to avoid loading the operated shoulder. We build your program around what you can do, not around what you can't.",
  },
  {
    q: "What is the difference between Bankart repair and Latarjet?",
    a: "Both surgeries aim to stabilise a shoulder that has dislocated repeatedly, but they do it differently. The specific approach affects how rehab is timed. We work from your surgeon's protocol and adapt the program as you progress. [CHRIS TO CONFIRM for clinical detail]",
  },
  {
    q: "Do I need a referral from my surgeon to start rehab?",
    a: "No referral is needed to book. We'll ask for your surgical notes or operation report at your first appointment so we can build a program that fits your surgery.",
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

export default function ShoulderStabilisationRehab() {
  return (
    <ReconstructionTemplate
      h1="Shoulder Stabilisation Rehab."
      intro="After a Bankart repair or Latarjet procedure, the shoulder needs a structured, phased program to get strong enough to handle the demands of your sport. We build a program from your surgery date, track strength milestones at each phase, and use testing — not timelines — to tell you when you're ready to go back."
      whoItsFor="This program is for athletes who have had shoulder stabilisation surgery — typically after one or more dislocations — and need a structured return-to-sport program. It applies to contact sports athletes (AFL, rugby, wrestling, BJJ), overhead athletes (swimming, tennis, cricket), and anyone whose shoulder instability has affected their training or competition. We also see athletes <strong>before surgery</strong> to build shoulder strength and range of motion ahead of the procedure, which typically improves post-surgical outcomes. [CHRIS TO CONFIRM for prehab benefit claim]"
      phases={phases}
      whileRehabbing="Your shoulder is recovering, but the rest of your body isn't. We adapt your training from day one — lower body strength, core work, and cardiovascular conditioning continue through the sling phase and beyond. Athletes who keep training through rehab come back in better overall condition than those who stop. We build that into your program from the start."
      faqs={faqs}
      relatedLinks={[
        { href: "/shoulder-rehab", label: "Shoulder rehab (non-surgical)" },
        { href: "/acl-rehab", label: "ACL rehab" },
        { href: "/performance-programs", label: "Performance programs" },
        { href: "/refer", label: "For surgeons and GPs" },
      ]}
      schemaJson={schema}
    />
  );
}
