import { useEffect, useRef, useState } from "react";
import {
  FaGlobe,
  FaLaptopCode,
  FaMobileAlt,
  FaShoppingCart,
  FaCogs,
  FaCode,
  FaCheckCircle,
  FaArrowRight,
  FaExternalLinkAlt,
  FaWhatsapp,
  FaEnvelope,
  FaSearch,
  FaHeadset,
  FaRocket,
  FaLightbulb,
  FaCalendarAlt,
  FaCalculator,
  FaBoxes,
  FaBriefcase,
  FaSchool,
  FaTools,
  FaBookOpen,
  FaTruck,
  FaClipboardList,
  FaBars,
  FaTimes,
} from "react-icons/fa";

/* ============================================================
   KRV Builds — Digital Development Studio
   Save as: src/Developer.jsx   |   Route: /developer
   Self-contained: React + react-icons (already in your project)
   + Tailwind core utilities. No other dependencies.
   ============================================================ */

const WHATSAPP_NUMBER = "916263268853"; // India (+91) 6263268853
const EMAIL = "adityakourav168@gmail.com";
const FORM_ID = "krv-enquiry";

const scrollToForm = () => {
  const el = document.getElementById(FORM_ID);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* Unsplash images (hot-linkable). Each <Img> has a gradient fallback,
   so a blocked/slow image never leaves an empty box. */
const IMG = {
  hero: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  heroSmall:
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
  web: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=80",
  software:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
  mobile:
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80",
  code: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
  ecom: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
  team: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
};

const shot = (url) =>
  `https://image.thum.io/get/width/900/crop/600/noanimate/${url}`;

const Img = ({ src, alt, className = "", fallback = "" }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} ${fallback} bg-gradient-to-br from-[#a97a2a] via-[#d9b46a] to-[#8a6420]`}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/* Scroll reveal (no dependency) */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`krv-reveal ${shown ? "krv-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

const SectionHead = ({ eyebrow, title, accent, sub, center = true }) => (
  <Reveal className={center ? "text-center max-w-3xl mx-auto mb-10 md:mb-14" : "mb-8"}>
    <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#a97a2a] mb-3">
      {eyebrow}
    </p>
    <h2 className="krv-display text-3xl md:text-5xl font-bold text-stone-900 leading-tight">
      {title} <span className="krv-gradient-text">{accent}</span>
    </h2>
    {sub && <p className="mt-4 text-stone-600 leading-7">{sub}</p>}
  </Reveal>
);

const CtaButton = ({ children, variant = "primary", onClick, className = "" }) => (
  <button
    type="button"
    onClick={onClick || scrollToForm}
    className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b46a] ${
      variant === "primary"
        ? "krv-btn text-stone-900 shadow-lg shadow-[#b8893b]/30"
        : "border border-[#b8893b]/50 text-stone-900 hover:bg-[#b8893b]/10"
    } ${className}`}
  >
    {children}
    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
  </button>
);

/* ---------------- Data ---------------- */
const SERVICES = [
  { icon: FaGlobe, title: "Website Development", desc: "Fast, responsive and search-engine-friendly websites for businesses and brands." },
  { icon: FaLaptopCode, title: "Web Applications", desc: "Interactive web apps and dashboards built around how your business works." },
  { icon: FaCode, title: "Custom Software", desc: "Software designed to your exact requirements, workflows and scale." },
  { icon: FaMobileAlt, title: "Android & Mobile Apps", desc: "Android and mobile applications for customers, staff and operations." },
  { icon: FaShoppingCart, title: "E-commerce Solutions", desc: "Online stores and ordering experiences ready for your products." },
  { icon: FaCogs, title: "Business Automation", desc: "Reduce manual, repetitive work with tools that fit your daily process." },
];

const WEBSITE_TYPES = [
  "Business websites",
  "Portfolio websites",
  "E-commerce websites",
  "Landing pages",
  "SEO-friendly websites",
  "Responsive websites",
];

const SOFTWARE = [
  { icon: FaCalendarAlt, title: "Event Management Software", desc: "Bookings, schedules, teams and event records in one place." },
  { icon: FaCalculator, title: "Accounting & Hisab-Kitab Software", desc: "Track income, expenses, parties and balances clearly." },
  { icon: FaBoxes, title: "Inventory Management Software", desc: "Stock in/out, items and supplier records organised." },
  { icon: FaBriefcase, title: "Business Management Software", desc: "Customers, orders, staff and reports under one system." },
  { icon: FaSchool, title: "School / Institute Management", desc: "Students, fees, attendance and admin work simplified." },
  { icon: FaTools, title: "Custom Software", desc: "Built according to your business requirements." },
];

const APPS = [
  { icon: FaShoppingCart, title: "E-commerce Apps" },
  { icon: FaBookOpen, title: "Online Learning Platforms" },
  { icon: FaTruck, title: "Online Delivery Apps" },
  { icon: FaClipboardList, title: "Business Management Apps" },
  { icon: FaCalendarAlt, title: "Customer Booking Apps" },
  { icon: FaMobileAlt, title: "Custom Android & Mobile Apps" },
];

const PROJECTS = [
  {
    title: "New Flower Decoration",
    type: "Business & Training Website",
    url: "https://newflowerdecoration.in/",
    img:"/newflowerimg.png",
    desc: "A complete website for an event decoration training institute — course pages, enrollment flow, gallery and responsive design.",
    tags: ["React", "Responsive", "Enrollment Forms"],
  },
  {
    title: "Vidya ERP",
    type: "School / Institute Management",
    url: "https://vidya-erp.netlify.app/",
    img:"/vidyaerpimg.png",
    desc: "An ERP-style management system concept for schools and institutes to organise their administrative work.",
    tags: ["Web Application", "ERP", "Management"],
  },
];

const PROCESS = [
  { icon: FaLightbulb, title: "Discuss Your Idea", desc: "Tell us what you need — free initial consultation." },
  { icon: FaHeadset, title: "Free Demo & Discussion", desc: "We talk through the approach before any project begins." },
  { icon: FaCode, title: "Design & Development", desc: "Your solution is built according to the agreed scope." },
  { icon: FaRocket, title: "Launch & Support", desc: "Go live, with 6 months free management for websites." },
];

/* ---------------- Enquiry form ---------------- */
const PROJECT_TYPES = [
  "Website Development",
  "Software Development",
  "Mobile App Development",
  "Other",
];

const EnquiryForm = () => {
  const [form, setForm] = useState({ name: "", phone: "", type: "", message: "" });
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState("");

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = "Please enter your full name.";
    const digits = form.phone.replace(/\D/g, "");
    const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) er.phone = "Enter a valid 10-digit mobile number.";
    if (!form.type) er.type = "Please select a project type.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const buildText = () =>
    [
      "Hello KRV Builds, I would like to make an enquiry.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Project Type: ${form.type}`,
      `Requirements: ${form.message.trim() || "Not provided"}`,
    ].join("\n");

  const sendWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setNote("WhatsApp has opened with your enquiry. Please review and press Send there.");
  };

  const sendEmail = () => {
    if (!validate()) return;
    const subject = `Enquiry: ${form.type} – ${form.name.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildText())}`;
    setNote("Your email app should open with the enquiry pre-filled. Please review and send it.");
  };

  const field =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-500 outline-none transition focus:bg-[#fffdf8] focus:ring-2 focus:ring-[#d9b46a]/70";
  const ok = "border-[#dccaa0]";
  const bad = "border-rose-400/70";

  return (
    <form onSubmit={sendWhatsApp} noValidate className="grid gap-5">
      <div>
        <label htmlFor="krv-name" className="block text-xs font-medium tracking-wide text-stone-700 mb-1.5">
          Full Name <span className="text-rose-400">*</span>
        </label>
        <input id="krv-name" type="text" autoComplete="name" value={form.name} onChange={set("name")}
          placeholder="Your full name" className={`${field} ${errors.name ? bad : ok}`} />
        {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="krv-phone" className="block text-xs font-medium tracking-wide text-stone-700 mb-1.5">
          Phone Number <span className="text-rose-400">*</span>
        </label>
        <input id="krv-phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")}
          placeholder="10-digit mobile number" className={`${field} ${errors.phone ? bad : ok}`} />
        {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="krv-type" className="block text-xs font-medium tracking-wide text-stone-700 mb-1.5">
          Project Type <span className="text-rose-400">*</span>
        </label>
        <select id="krv-type" value={form.type} onChange={set("type")}
          className={`${field} ${errors.type ? bad : ok} appearance-none`}>
          <option value="" className="text-stone-900">Select project type</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t} className="text-stone-900">{t}</option>
          ))}
        </select>
        {errors.type && <p className="mt-1 text-xs text-rose-400">{errors.type}</p>}
      </div>

      <div>
        <label htmlFor="krv-msg" className="block text-xs font-medium tracking-wide text-stone-700 mb-1.5">
          Message / Project Requirements <span className="text-stone-500">(optional)</span>
        </label>
        <textarea id="krv-msg" rows={4} value={form.message} onChange={set("message")}
          placeholder="Tell us briefly about your idea or requirements..." className={`${field} ${ok} resize-none`} />
      </div>

      <button type="submit"
        className="krv-btn group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-stone-900 shadow-lg shadow-[#b8893b]/30 transition-all duration-300 hover:-translate-y-0.5">
        <FaWhatsapp className="text-lg" /> Submit Enquiry
        <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
      </button>

      <div className="flex items-center gap-3 text-xs text-stone-500">
        <span className="h-px flex-1 bg-[#e7dcc3]" /> or <span className="h-px flex-1 bg-[#e7dcc3]" />
      </div>

      <button type="button" onClick={sendEmail}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b8893b]/50 px-8 py-3.5 text-sm font-medium text-stone-900 transition hover:bg-[#b8893b]/10">
        <FaEnvelope /> Send Enquiry by Email
      </button>

      <p className="text-xs text-stone-500 leading-relaxed" aria-live="polite">
        {note ||
          "Submitting opens WhatsApp (or your email app) with your details pre-filled so you can review and send. Nothing is stored or sent automatically."}
      </p>
    </form>
  );
};

/* ---------------- Page ---------------- */
const Developer = () => {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const prev = document.title;
    document.title = "KRV Builds — Digital Development Studio";
    return () => {
      document.title = prev;
    };
  }, []);

  const go = (id) => {
    setMenu(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const links = [
    ["Services", "krv-services"],
    ["Software", "krv-software"],
    ["Apps", "krv-apps"],
    ["Projects", "krv-projects"],
    ["Pricing", "krv-pricing"],
  ];

  return (
    <div className="krv-root min-h-screen bg-[#faf6ee] text-stone-800 overflow-x-hidden">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600&display=swap");
        .krv-root { font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .krv-display { font-family: "Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif; letter-spacing: -0.01em; }
        .krv-gradient-text { background: linear-gradient(90deg,#8a6420,#c99a3e 50%,#a97a2a); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .krv-btn { background: linear-gradient(135deg,#e6c882,#c99a3e 55%,#a97a2a); background-size: 140% 140%; color: #2a1d08 !important; }
        .krv-btn:hover { background-position: 100% 0; }
        .krv-dark { background: linear-gradient(135deg,#2a1d0e,#3b2a14 60%,#1f160a); border: 1px solid rgba(217,180,106,.45); }
        .krv-card { background: linear-gradient(180deg,#ffffff,#fffaf0); border: 1px solid #e7dcc3; box-shadow: 0 6px 22px -14px rgba(120,90,30,.35); }
        .krv-card:hover { border-color: #c99a3e; box-shadow: 0 20px 40px -20px rgba(169,122,42,.5); }
        .krv-grid-bg { background-image: linear-gradient(rgba(184,137,59,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(184,137,59,.10) 1px, transparent 1px); background-size: 44px 44px; -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%); mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%); }
        .krv-reveal { opacity: 0; transform: translateY(22px); transition: opacity .8s ease, transform .8s ease; }
        .krv-in { opacity: 1; transform: none; }
        @keyframes krv-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes krv-pulse { 0%,100% { opacity:.35; } 50% { opacity:.6; } }
        .krv-float { animation: krv-float 6s ease-in-out infinite; }
        .krv-glow { animation: krv-pulse 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .krv-reveal { opacity: 1; transform: none; transition: none; }
          .krv-float, .krv-glow { animation: none; }
        }
      `}</style>

      {/* ---------- Header ---------- */}
      <header className="sticky top-0 z-50 border-b border-[#e7dcc3] bg-[#faf6ee]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 h-16">
          <a href="/developer" className="flex items-center gap-2.5" aria-label="KRV Builds">
            <span className="krv-btn w-9 h-9 rounded-xl flex items-center justify-center text-stone-900 font-bold text-sm">K</span>
            <span className="leading-tight">
              <span className="block text-stone-900 font-semibold">KRV Builds</span>
              <span className="block text-[10px] tracking-[0.2em] uppercase text-stone-600">Digital Development Studio</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-stone-700">
            {links.map(([l, id]) => (
              <button key={id} type="button" onClick={() => go(id)} className="hover:text-stone-900 transition">
                {l}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={scrollToForm}
              className="krv-btn hidden sm:inline-flex rounded-full px-5 py-2 text-sm font-semibold text-stone-900">
              Get a Free Demo
            </button>
            <button type="button" aria-label="Toggle menu" aria-expanded={menu}
              onClick={() => setMenu((m) => !m)} className="md:hidden text-stone-900 text-xl p-2">
              {menu ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="md:hidden border-t border-[#e7dcc3] px-5 py-4 grid gap-3 text-sm">
            {links.map(([l, id]) => (
              <button key={id} type="button" onClick={() => go(id)} className="text-left text-stone-700 py-1">
                {l}
              </button>
            ))}
            <button type="button" onClick={() => { setMenu(false); scrollToForm(); }}
              className="krv-btn rounded-full px-5 py-2.5 font-semibold text-stone-900">
              Get a Free Demo
            </button>
          </div>
        )}
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative isolate px-5 md:px-8 pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="krv-grid-bg absolute inset-0 -z-10" />
        <div className="krv-glow absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#d9b46a]/35 blur-3xl -z-10" />
        <div className="krv-glow absolute top-40 -right-24 w-96 h-96 rounded-full bg-[#e9c98a]/30 blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d9c18f] bg-white/70 px-4 py-1.5 text-xs tracking-wide text-stone-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Free consultation & demo before you commit
            </span>
            <h1 className="krv-display text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-[1.08]">
              We build websites, software & apps that <span className="krv-gradient-text">grow your business online.</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-stone-600 leading-8 max-w-xl">
              KRV Builds is a digital development studio creating websites, web applications,
              custom software and mobile apps — tailored to your requirements.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <CtaButton>Get a Free Demo</CtaButton>
              <CtaButton variant="ghost" onClick={() => go("krv-projects")}>View Our Projects</CtaButton>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                ["Free", "Consultation"],
                ["6 Months", "Website Mgmt Free"],
                ["Custom", "Built for You"],
              ].map(([a, b]) => (
                <div key={a}>
                  <p className="krv-display text-xl md:text-2xl font-bold text-stone-900">{a}</p>
                  <p className="text-[11px] md:text-xs uppercase tracking-wider text-stone-500 mt-1">{b}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="krv-card rounded-3xl p-2 shadow-2xl shadow-[#b8893b]/20">
              <Img src={IMG.hero} alt="Software analytics dashboard on a screen"
                className="w-full h-64 sm:h-80 lg:h-[420px] object-cover rounded-[20px]" />
            </div>
            <div className="krv-float absolute -bottom-6 -left-3 sm:-left-8 w-28 sm:w-36 rounded-2xl overflow-hidden border border-[#d9c18f] shadow-xl">
              <Img src={IMG.heroSmall} alt="Mobile app on a smartphone" className="w-full h-36 sm:h-44 object-cover" />
            </div>
            <div className="absolute -top-4 -right-2 sm:-right-5 krv-card rounded-2xl px-4 py-3 flex items-center gap-3">
              <span className="krv-btn w-9 h-9 rounded-xl flex items-center justify-center text-stone-900"><FaSearch /></span>
              <span className="text-xs leading-tight text-stone-700">SEO-friendly<br /><b className="text-stone-900">Responsive builds</b></span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="krv-services" className="px-5 md:px-8 py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="What We Do" title="Everything you need to" accent="go digital"
            sub="From a simple business website to custom software and mobile apps — one studio for your digital needs." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <div className="krv-card h-full rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5">
                  <span className="krv-btn w-12 h-12 rounded-xl flex items-center justify-center text-stone-900 text-lg mb-5">
                    <s.icon />
                  </span>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">{s.title}</h3>
                  <p className="text-sm leading-7 text-stone-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Website Development ---------- */}
      <section className="px-5 md:px-8 py-16 md:py-24 bg-[#f4ecda]/70">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="krv-card rounded-3xl p-2">
                <Img src={IMG.web} alt="Website design on a laptop" className="w-full h-72 md:h-96 object-cover rounded-[20px]" />
              </div>
              <div className="krv-float absolute -bottom-5 -right-2 sm:-right-6 w-40 sm:w-52 rounded-2xl overflow-hidden border border-[#d9c18f] shadow-xl">
                <Img src={IMG.ecom} alt="Online payment on an e-commerce website" className="w-full h-28 sm:h-36 object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#a97a2a] mb-3">Website Development</p>
            <h2 className="krv-display text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Websites that look <span className="krv-gradient-text">professional</span> on every screen
            </h2>
            <p className="mt-4 text-stone-600 leading-7">
              Clean design, responsive layouts and a search-engine-friendly structure to help you build
              a strong online presence and reach more potential customers.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {WEBSITE_TYPES.map((w) => (
                <li key={w} className="flex items-center gap-3 text-sm text-stone-700 krv-card rounded-xl px-4 py-3">
                  <FaCheckCircle className="text-[#a97a2a] shrink-0" /> {w}
                </li>
              ))}
            </ul>
            <div className="mt-8"><CtaButton>Start Your Project</CtaButton></div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Software ---------- */}
      <section id="krv-software" className="px-5 md:px-8 py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="Software Development" title="Software built around" accent="your business"
            sub="Examples of the kind of software we can build — every solution is customised to your requirements." />
          <div className="grid lg:grid-cols-5 gap-6">
            <Reveal className="lg:col-span-2">
              <div className="krv-card rounded-3xl p-2 h-full">
                <Img src={IMG.software} alt="Business software dashboard with charts"
                  className="w-full h-64 lg:h-full min-h-[18rem] object-cover rounded-[20px]" />
              </div>
            </Reveal>
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
              {SOFTWARE.map((s, i) => (
                <Reveal key={s.title} delay={i * 70}>
                  <div className="krv-card h-full rounded-2xl p-5 transition-all duration-500 hover:-translate-y-1.5">
                    <s.icon className="text-xl text-[#b8893b] mb-3" />
                    <h3 className="font-semibold text-stone-900 mb-1.5">{s.title}</h3>
                    <p className="text-sm leading-6 text-stone-600">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Mobile Apps ---------- */}
      <section id="krv-apps" className="px-5 md:px-8 py-16 md:py-24 bg-[#f4ecda]/70 scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#a97a2a] mb-3">Mobile App Development</p>
            <h2 className="krv-display text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Android & mobile apps, <span className="krv-gradient-text">customised for you</span>
            </h2>
            <p className="mt-4 text-stone-600 leading-7">
              Whether it's for your customers or your team, we can plan and build a mobile app that matches
              your idea. Features and scope are decided together, according to your requirements.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {APPS.map((a) => (
                <div key={a.title} className="krv-card rounded-xl px-4 py-3.5 flex items-center gap-3 text-sm text-stone-800">
                  <a.icon className="text-[#a97a2a] shrink-0" /> {a.title}
                </div>
              ))}
            </div>
            <div className="mt-8"><CtaButton>Discuss Your Idea</CtaButton></div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <div className="krv-card rounded-3xl p-2">
                <Img src={IMG.mobile} alt="Mobile app interface on a smartphone" className="w-full h-72 md:h-[26rem] object-cover rounded-[20px]" />
              </div>
              <div className="krv-float absolute -bottom-5 -left-2 sm:-left-6 w-40 sm:w-52 rounded-2xl overflow-hidden border border-[#d9c18f] shadow-xl">
                <Img src={IMG.code} alt="Source code on a monitor" className="w-full h-28 sm:h-36 object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Free Demo & Pricing ---------- */}
      <section id="krv-pricing" className="px-5 md:px-8 py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="Free Demo & Pricing" title="Talk first. Decide" accent="later."
            sub="No fixed or misleading prices — every project is different, so charges are discussed according to your requirements and scope." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "Free Consultation", d: "Share your idea and get honest guidance — at no cost.", icon: FaHeadset },
              { t: "Free Demo / Discussion", d: "We discuss the approach and a demo before starting any project.", icon: FaLightbulb },
              { t: "6 Months Free Website Management", d: "Included after website development.", icon: FaGlobe },
              { t: "SEO-Friendly Development", d: "Responsive design and a search-engine-friendly structure.", icon: FaSearch },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 80}>
                <div className="krv-card h-full rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5">
                  <c.icon className="text-2xl text-[#a97a2a] mb-4" />
                  <h3 className="font-semibold text-stone-900 mb-2">{c.t}</h3>
                  <p className="text-sm leading-6 text-stone-600">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-8 relative overflow-hidden rounded-3xl p-8 md:p-12 text-center krv-dark">
              <h3 className="krv-display text-2xl md:text-4xl font-bold text-[#fff8e7]">Have a project in mind?</h3>
              <p className="mt-3 text-[#ead9b0] max-w-xl mx-auto text-sm md:text-base leading-7">
                Tell us what you need and we'll discuss the scope and charges with you. We help you build
                your online presence — we don't promise rankings, traffic or sales.
              </p>
              <button type="button" onClick={scrollToForm}
                className="mt-6 inline-flex items-center gap-2 rounded-full krv-btn font-semibold px-8 py-3.5 text-sm transition hover:-translate-y-0.5 hover:shadow-xl shadow-lg shadow-black/30">
                Get a Free Demo <FaArrowRight className="text-xs" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Portfolio ---------- */}
      <section id="krv-projects" className="px-5 md:px-8 py-16 md:py-24 bg-[#f4ecda]/70 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="Our Work" title="Live projects you can" accent="visit today"
            sub="Real projects built by KRV Builds." />
          <div className="grid md:grid-cols-2 gap-7">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <article className="krv-card group h-full rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="block relative overflow-hidden bg-stone-200">
                   <img
  src={p.img}
  alt={`${p.title} website preview`}
  className="w-full h-56 md:h-64 object-cover object-top"
  onError={(e) => console.log("Image load failed:", e.currentTarget.src)}
/>
                    <span className="absolute top-3 left-3 rounded-full bg-[#1f160a]/75 backdrop-blur px-3 py-1 text-[11px] tracking-wide text-[#fff8e7]">
                      {p.type}
                    </span>
                  </a>
                  <div className="p-6 md:p-7">
                    <h3 className="krv-display text-xl md:text-2xl font-semibold text-stone-900">{p.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full border border-[#e7dcc3] bg-white px-3 py-1 text-xs text-stone-700">{t}</span>
                      ))}
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer"
                      className="krv-btn mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5">
                      Visit Website <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="px-5 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="How It Works" title="A simple, transparent" accent="process" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="krv-card h-full rounded-2xl p-6 relative">
                  <span className="absolute top-4 right-5 krv-display text-4xl font-bold text-[#b8893b]/25">0{i + 1}</span>
                  <s.icon className="text-2xl text-[#b8893b] mb-4" />
                  <h3 className="font-semibold text-stone-900 mb-2">{s.title}</h3>
                  <p className="text-sm leading-6 text-stone-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Enquiry ---------- */}
      <section id={FORM_ID} className="relative px-5 md:px-8 py-16 md:py-24 scroll-mt-16 bg-[#f4ecda]/70">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-2">
            <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#a97a2a] mb-3">Enquiry</p>
            <h2 className="krv-display text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Let's discuss <span className="krv-gradient-text">your idea</span>
            </h2>
            <p className="mt-4 text-stone-600 leading-7">
              Fill in your details and send them to us on WhatsApp or by email. Your first consultation and demo discussion are free.
            </p>
            <div className="mt-6 hidden lg:block krv-card rounded-2xl p-2">
              <Img src={IMG.team} alt="Team discussing a project" className="w-full h-56 object-cover rounded-xl" />
            </div>
            <div className="mt-6 grid gap-3 text-sm">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-stone-700 hover:text-stone-900 transition">
                <FaWhatsapp className="text-emerald-600 text-lg" /> +91 62632 68853
              </a>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 text-stone-700 hover:text-stone-900 transition break-all">
                <FaEnvelope className="text-[#a97a2a] text-lg shrink-0" /> {EMAIL}
              </a>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <div className="krv-card rounded-3xl p-6 md:p-9">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Closing CTA + mini footer ---------- */}
      <section className="px-5 md:px-8 py-16 text-center">
        <Reveal className="max-w-2xl mx-auto">
          <h2 className="krv-display text-2xl md:text-4xl font-bold text-stone-900">
            Ready to <span className="krv-gradient-text">build something great?</span>
          </h2>
          <p className="mt-3 text-stone-600">Start with a free consultation — no commitment.</p>
          <div className="mt-6 flex justify-center"><CtaButton>Discuss Your Idea</CtaButton></div>
        </Reveal>
      </section>

      <footer className="border-t border-[#e7dcc3] px-5 md:px-8 py-6 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} KRV Builds · Digital Development Studio
      </footer>
    </div>
  );
};

export default Developer;