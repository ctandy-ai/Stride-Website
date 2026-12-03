"use client";
import ReconstructionTemplate from "@/components/sections/ReconstructionTemplate";
import type { ReconPhase, ReconFAQ } from "@/components/sections/ReconstructionTemplate";

const phases: ReconPhase[] = [
  {
    phase: "Phase 1",
    title: "Protect and reduce swelling",
    typically: "weeks 1–6",
    what: "Non-weight-bearing or partial weight-bearing in a boot. Exercises focus on ankle pumps, toe and calf movements to control swelling and prevent stiffness in the rest of the lower limb. Knee and hip strength work continues.",
    gate: "Full weight-bearing without significant pain or swelling [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 2",
    title: "Weight-bearing and balance",
    typically: "weeks 6–12",
    what: "Progressive weight-bearing, then single-leg balance and proprioception training. Calf and peroneals (the muscles around the outside of the ankle) are strengthened. Bike and pool work for cardiovascular fitness.",
    gate: "Single-leg balance symmetry, no pain with normal gait [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 3",
    title: "Strength and change of direction",
    typically: "weeks 12–20",
    what: "Running reintroduction, lateral movement, cutting and pivoting. Strength testing at this stage compares the operated ankle to the other side. Sport-specific footwork is introduced when strength targets are met.",
    gate: "Calf strength and hop symmetry >80% [CHRIS TO CONFIRM]",
  },
  {
    phase: "Phase 4",
    title: "Return to sport",
    typically: "weeks 20–28",
    what: "Full training reintroduction including contact and game-speed activity. Final return-to-sport testing before clearance. Ankle tape or brace use in early return-to-sport is common and discussed with your surgeon. [CHRIS TO CONFIRM]",
    gate: "Return-to-sport testing passed: strength, hop and sport-specific tasks [CHRIS TO CONFIRM]",
  },
];

const faqs: ReconFAQ[] = [
  {
    q: "How long does ankle reconstruction rehab typically take?",
    a: "Return to full sport typically takes 5–9 months after ankle ligament reconstruction, depending on the surgery and the demands of your sport. Cutting and pivoting sports (AFL, soccer, netball) generally take longer to clear than straight-line running sports. Clearance is based on testing, not the calendar. [CHRIS TO CONFIRM]",
  },
  {
    q: "Will I need to tape or brace my ankle when I go back to sport?",
    a: "Many athletes return with ankle taping or a brace in the early stages of return-to-sport. This is typically discussed with your surgeon and depends on the type of surgery, your sport and how you're tracking in testing. [CHRIS TO CONFIRM]",
  },
  {
    q: "I've had multiple ankle sprains. Is reconstruction rehab different from sprain rehab?",
    a: "Yes. After reconstruction surgery, the repair needs to be protected in the early phases before loading it progressively. The timeline and what you can do in each phase is guided by what was done surgically. We work from your operation report and your surgeon's protocol.",
  },
  {
    q: "Can I do upper body and bike work while the ankle is recovering?",
    a: "Yes. Upper body training continues from early in rehab. Stationary bike and pool sessions are usually introduced from around weeks 6–8 when weight-bearing is comfortable. [CHRIS TO CONFIRM]",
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

export default function AnkleLigamentReconstructionRehab() {
  return (
    <ReconstructionTemplate
      h1="Ankle Ligament Reconstruction Rehab."
      intro="Repeated ankle sprains can damage the ligaments to the point where they won't hold up without surgery. After reconstruction, the ankle needs a structured program that protects the repair early, then progressively loads it until it can handle the cutting, pivoting and landing your sport demands. We test ankle strength and function at each milestone and use those results to decide when you move to the next phase."
      whoItsFor="This program is for athletes who have had ankle ligament reconstruction — typically after chronic ankle instability where sprains kept happening despite conservative treatment. We commonly see AFL, soccer, netball and basketball athletes, as well as runners with significant instability. We also work with athletes <strong>before surgery</strong> where the timing allows, building ankle strength and balance to improve post-surgical recovery. [CHRIS TO CONFIRM for prehab benefit claim]"
      phases={phases}
      whileRehabbing="A reconstructed ankle doesn't mean the rest of your body gets to rest. Upper body training, core work and hip strength continue from day one. When you can tolerate it, stationary bike and pool work maintain your cardiovascular fitness without loading the ankle. By the time you're running again, your base fitness is in a much better place than if you'd stopped training entirely."
      faqs={faqs}
      relatedLinks={[
        { href: "/ankle-rehab", label: "Ankle sprain rehab (non-surgical)" },
        { href: "/acl-rehab", label: "ACL rehab" },
        { href: "/performance-programs", label: "Performance programs" },
        { href: "/refer", label: "For surgeons and GPs" },
      ]}
      schemaJson={schema}
    />
  );
}
