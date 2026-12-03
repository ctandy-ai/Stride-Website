"use client";
import ReconstructionTemplate from "@/components/sections/ReconstructionTemplate";
import type { ReconPhase, ReconFAQ } from "@/components/sections/ReconstructionTemplate";

const phases: ReconPhase[] = [
  {
    phase: "Phase 1",
    title: "Protect the repair and reduce swelling",
    typically: "weeks 1–6",
    what: "Partial weight-bearing on crutches. Movement restrictions apply depending on what was done during surgery — labral repair and FAI bony work have different early protocols. Gentle hip muscle activation and stationary bike (low resistance, restricted range) introduced when cleared. [CHRIS TO CONFIRM protocol specifics]",
    gate: "Full weight-bearing without pain, cleared by surgeon [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 2",
    title: "Build hip strength and control",
    typically: "weeks 6–16",
    what: "Progressive hip muscle strengthening: glutes, hip flexors, adductors and deep hip stabilisers. Single-leg exercises introduced when hip is stable. Pool running and bike work for fitness. No high-impact or rotational loading yet.",
    gate: "Hip strength >70% of opposite side, no pain with single-leg work [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 3",
    title: "Running and change of direction",
    typically: "weeks 16–28",
    what: "Straight-line running progresses to cutting and change of direction. Kicking mechanics assessed for footballers. Load is tracked and built systematically — this phase is where re-injury risk is highest if rushed.",
    gate: "Hip strength symmetry >80%, running mechanics assessed [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 4",
    title: "Return to full training",
    typically: "weeks 28–40",
    what: "Sport-specific drills at match speed. Contact reintroduction for contact sport athletes. Final return-to-sport testing before clearance. Timeline varies significantly by sport and what was done surgically. [CHRIS TO CONFIRM]",
    gate: "Return-to-sport testing passed: strength, hop and sport task tests [CHRIS TO CONFIRM]",
  },
];

const faqs: ReconFAQ[] = [
  {
    q: "How long does hip arthroscopy rehab typically take?",
    a: "Return to sport typically takes 6–12 months after hip arthroscopy, depending on what was done (FAI bone work, labral repair, or both) and the demands of your sport. High-rotation sports like AFL and soccer often take longer to clear than straight-line sports. [CHRIS TO CONFIRM]",
  },
  {
    q: "I've had hip pain for a long time before surgery. Does that affect rehab?",
    a: "Yes. Athletes who've had hip pain for a long time often develop compensatory movement patterns — the muscles around the hip stop working the way they should because the hip has been hurting. Part of rehab is retraining those patterns, not just building strength.",
  },
  {
    q: "Can I still train while rehabbing my hip?",
    a: "Upper body training continues from early in rehab. Stationary bike is usually introduced within the first few weeks at restricted range. Pool running and swimming can begin when crutches are no longer needed. We build your program to keep you as active as possible through the whole process.",
  },
  {
    q: "What is FAI and why does it need surgery?",
    a: "Femoroacetabular impingement (FAI) is a condition where the shape of the hip joint causes the bones to pinch on each other during movement, often damaging the labrum (the cartilage rim around the socket). When conservative treatment doesn't resolve it, surgery reshapes the joint and repairs the labrum. We see athletes before surgery as well as after. [CHRIS TO CONFIRM for clinical accuracy]",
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

export default function HipArthroscopyRehab() {
  return (
    <ReconstructionTemplate
      h1="Hip Arthroscopy Rehab."
      intro="Hip arthroscopy — whether for FAI, a labral repair, or both — requires a structured rehabilitation program that moves through clearly defined phases. The hip has to be protected in the early weeks, then progressively loaded through strength, running and sport-specific work before you're tested and cleared. We track hip strength and function at each stage and use that data to guide when you're ready to move forward."
      whoItsFor="This program is for athletes who have had hip arthroscopy surgery, most commonly for femoroacetabular impingement (FAI) or a labral tear. We work with AFL, soccer, netball and running athletes, as well as dancers and martial artists. Hip issues often build over months or years before surgery — we also see athletes <strong>before the procedure</strong> to build hip strength and address movement patterns ahead of their operation. [CHRIS TO CONFIRM for prehab benefit claim]"
      phases={phases}
      whileRehabbing="Hip rehab is long, and stopping all training is not the answer. Upper body work and core training begin early, and stationary bike is usually introduced within the first couple of weeks at a restricted range. We also work on the parts of your body that have been compensating for your hip — often the lower back, glutes and opposite leg — so you come back better prepared than when you went in."
      faqs={faqs}
      relatedLinks={[
        { href: "/hip-groin-rehab", label: "Hip & groin rehab (non-surgical)" },
        { href: "/acl-rehab", label: "ACL rehab" },
        { href: "/performance-programs", label: "Performance programs" },
        { href: "/refer", label: "For surgeons and GPs" },
      ]}
      schemaJson={schema}
    />
  );
}
