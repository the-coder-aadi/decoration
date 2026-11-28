import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://newflowerdecoration.in";

/* Per-page title / description / canonical (helps Google show the right
   snippet for each page). Add a new line here if you add a new route. */
const PAGES = {
  "/": {
    title: "Flower & Event Decoration Training Institute in Gadarwara, MP | New Flower",
    description:
      "Practical 21-day event decoration course in Gadarwara, Madhya Pradesh – flower, tent, balloon, SFX, fireworks & lights. Batch 21 starts 19 March 2027. ISO certified institute.",
  },
  "/online-courses": {
    title: "Online Event Decoration Courses in Hindi | New Flower Decoration",
    description:
      "Learn balloon decoration, flower decoration, event SFX and fireworks online in Hindi. 80+ video classes, 25+ hours, 1 year access on the learning app.",
  },
  "/enquire-form": {
    title: "Course Enquiry – Decoration Training | New Flower Decoration",
    description:
      "Enquire about offline and online decoration courses, batches and fees at New Flower Decoration Training Institute, Gadarwara.",
  },
  "/developer": {
    title: "KRV Builds — Digital Development Studio | Website, Software & App Development",
    description:
      "KRV Builds builds business websites, web applications, custom software and Android apps. Free consultation and demo, 6 months free website management.",
  },
  "/course/offline-tent-flower-training": {
    title: "Offline Event Decoration Course – 21st Batch, 19 March 2027 | New Flower",
    description:
      "21-day offline training: flower, tent house, balloon, SFX, fireworks, light decoration & AI Master Class. Mon–Sat, 11 AM–5 PM. Total fee ₹25,000. Gadarwara, MP.",
  },
  "/course/all-in-one-event-course": {
    title: "All-in-One Event Course (Online, Hindi) | New Flower Decoration",
    description:
      "80+ videos and 25+ hours covering balloon, flower, SFX and fireworks decoration. One-time purchase with 1 year access on the learning app.",
  },
  "/course/balloon-decor-course": {
    title: "Basic to Advanced Balloon Decoration Course (Online) | New Flower",
    description:
      "Recorded online balloon decoration course – basic to advanced setups, trending themes, cut-out decoration and vendor information.",
  },
};

const setMeta = (selector, create, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(el.tagName === "LINK" ? "href" : "content", value);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const page = PAGES[path];
    if (!page) return;
    const url = SITE + (path === "/" ? "/" : path);

    document.title = page.title;
    const meta = (attr, name) => () => {
      const m = document.createElement("meta");
      m.setAttribute(attr, name);
      return m;
    };
    setMeta('meta[name="description"]', meta("name", "description"), page.description);
    setMeta('meta[property="og:title"]', meta("property", "og:title"), page.title);
    setMeta('meta[property="og:description"]', meta("property", "og:description"), page.description);
    setMeta('meta[property="og:url"]', meta("property", "og:url"), url);
    setMeta('meta[name="twitter:title"]', meta("name", "twitter:title"), page.title);
    setMeta('meta[name="twitter:description"]', meta("name", "twitter:description"), page.description);
    setMeta('link[rel="canonical"]', () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    }, url);
  }, [pathname]);

  return null;
};

export default RouteSeo;
