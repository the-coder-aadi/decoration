import {
  PartyPopper,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  Check,
} from "lucide-react";
import Reveal from "./Reveal";

const LEARNING_CATEGORIES = [
  {
    title: "Decoration Skills",
    icon: PartyPopper,
    items: [
      "Basic to Advance Balloon Decoration",
      "Theme Decoration",
      "Cut-Out Design",
      "Flower Decoration",
      "Stapler Cloth Work",
    ],
  },
  {
    title: "Special Effects",
    icon: Sparkles,
    items: [
      "Cold Pyro",
      "Dry Ice Effects",
      "CO₂ LED Work",
      "Sparkle Machine",
      "CO₂ Jumbo Machines",
    ],
  },
  {
    title: "Event Management",
    icon: BriefcaseBusiness,
    items: [
      "Customer Dealing",
      "Vendor Management",
      "Production House",
      "On-Spot Event Management",
      "Wholesaler Information",
    ],
  },
  {
    title: "Advanced Learning",
    icon: GraduationCap,
    items: [
      "Bride Entry",
      "Haldi Decoration",
      "Mehndi Decoration",
      "Basic Truss Setup",
      "Fire Show (Mines)",
    ],
  },
];

const OFFLINE_MODULES = [
  "All Types of Flower Decoration",
  "Tent House Work & Fabric Decoration",
  "Balloon Decoration",
  "Event SFX Work",
  "Fireworks & Special Effects",
  "Light Decoration",
  "AI Master Class",
];

const PRACTICAL_TRAINING = [
  "Live Event Setup & Hands-on Practice",
  "Stage, Entry Gate & Mandap Decoration",
  "Artificial & Natural Flower Work",
];

const WhatYouLearn = () => (
  <section className="py-12 md:py-20 px-5 md:px-8 bg-brand-champagne/30">

    <Reveal>
      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">

        <p className="uppercase tracking-[0.35em] text-xs text-brand-primary mb-3">
          Course Curriculum
        </p>

        <h2 className="nfd-display text-3xl md:text-5xl text-brand-ink">
          What You'll
          <span className="italic text-brand-gold"> Learn</span>
        </h2>

        <p className="mt-5 text-brand-ink/65 leading-7">
          A complete professional training program covering decoration,
          event management, special effects and advanced practical skills.
        </p>

      </div>
    </Reveal>

    <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-4 gap-7">

      {LEARNING_CATEGORIES.map((card, i) => {

        const Icon = card.icon;

        return (

          <Reveal key={card.title} delay={i * 120}>

            <div className="group h-full bg-white rounded-3xl p-7 border border-brand-champagne hover:border-brand-gold hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-brand-primary/10">

              <div className="w-16 h-16 rounded-full bg-brand-champagne flex items-center justify-center text-brand-primary mb-6 transition-all duration-500 group-hover:bg-brand-primary group-hover:text-brand-gold">

                <Icon size={30} />

              </div>

              <h3 className="nfd-display text-2xl text-brand-ink mb-5">
                {card.title}
              </h3>

              <div className="space-y-4">

                {card.items.map((item) => (

                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >

                    <div className="w-6 h-6 rounded-full bg-brand-champagne flex items-center justify-center mt-0.5">

                      <Check
                        size={14}
                        className="text-brand-primary"
                      />

                    </div>

                    <span className="text-sm leading-6 text-brand-ink/70">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </Reveal>

        );

      })}

    </div>

    {/* Offline course modules (21st Batch) */}
    <Reveal>
      <div className="max-w-7xl mx-auto mt-10 grid md:grid-cols-2 gap-7">

        <div className="bg-white rounded-3xl p-7 border border-brand-champagne shadow-sm">
          <h3 className="nfd-display text-2xl text-brand-ink mb-5">
            Offline Course Training Modules
          </h3>
          <div className="space-y-4">
            {OFFLINE_MODULES.map((item, i) => (
              <div key={item} className="flex items-start gap-3">
                <span className="w-6 h-6 shrink-0 rounded-full bg-brand-champagne text-brand-primary text-xs font-semibold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm leading-6 text-brand-ink/70">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-brand-champagne shadow-sm">
          <h3 className="nfd-display text-2xl text-brand-ink mb-5">
            Practical Training
          </h3>
          <div className="space-y-4">
            {PRACTICAL_TRAINING.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-champagne flex items-center justify-center mt-0.5">
                  <Check size={14} className="text-brand-primary" />
                </div>
                <span className="text-sm leading-6 text-brand-ink/70">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </Reveal>

  </section>
);

export default WhatYouLearn;