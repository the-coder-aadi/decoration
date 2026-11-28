/* ============================================================
   Lightweight English <-> Hindi translation engine (no library)

   - Default language: English.
   - Hindi texts live in ./hi.js (English text -> Hindi text).
   - The selected language is remembered in localStorage.
   - Works on every page: text nodes + placeholder / alt /
     aria-label / title attributes are translated automatically,
     including content that appears later (menus, popups, routes).
   - Switching back to English restores the original text exactly.
   - Text that has no entry in hi.js is simply left in English.
   ============================================================ */
import { useEffect, useState } from "react";
import HI from "./hi.js";

const STORAGE_KEY = "nfd-lang";
const ATTRS = ["placeholder", "alt", "aria-label", "title"];
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);

let currentLang = "en";
let observer = null;
const listeners = new Set();
const textRec = new WeakMap(); // Text node -> { orig, applied }
const attrRec = new WeakMap(); // Element -> { attr: { orig, applied } }

const norm = (s) => s.replace(/\s+/g, " ").trim();

const isSkipped = (el, forAttr = false) => {
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    if (forAttr ? ["SCRIPT", "STYLE", "NOSCRIPT"].includes(n.tagName) : SKIP_TAGS.has(n.tagName)) return true;
    if (n.classList && n.classList.contains("notranslate")) return true;
    if (n.getAttribute && n.getAttribute("translate") === "no") return true;
  }
  return false;
};

const translateText = (node) => {
  const parent = node.parentElement;
  if (!parent || isSkipped(parent)) return;
  const rec = textRec.get(node);
  const current = node.nodeValue;
  // If React changed the text since our last write, current is the new original.
  const src = rec && current === rec.applied ? rec.orig : current;

  if (currentLang === "en") {
    if (rec && current === rec.applied) {
      node.nodeValue = rec.orig;
      textRec.delete(node);
    }
    return;
  }

  const key = norm(src);
  const hi = key && HI[key];
  if (!hi) return;
  const lead = src.match(/^\s*/)[0];
  const trail = src.match(/\s*$/)[0];
  const out = lead + hi + trail;
  if (current !== out) node.nodeValue = out;
  textRec.set(node, { orig: src, applied: out });
};

const translateAttrs = (el) => {
  if (!el.getAttribute || isSkipped(el, true)) return;
  for (const attr of ATTRS) {
    if (!el.hasAttribute(attr)) continue;
    const records = attrRec.get(el) || {};
    const rec = records[attr];
    const current = el.getAttribute(attr);
    const src = rec && current === rec.applied ? rec.orig : current;

    if (currentLang === "en") {
      if (rec && current === rec.applied) {
        el.setAttribute(attr, rec.orig);
        delete records[attr];
      }
      continue;
    }
    const hi = HI[norm(src)];
    if (!hi) continue;
    if (current !== hi) el.setAttribute(attr, hi);
    records[attr] = { orig: src, applied: hi };
    attrRec.set(el, records);
  }
};

const translateTree = (root) => {
  if (!root) return;
  if (root.nodeType === 3) return translateText(root);
  if (root.nodeType !== 1) return;
  translateAttrs(root);
  if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(root.tagName)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) =>
      n.nodeType === 1 && ["SCRIPT", "STYLE", "NOSCRIPT"].includes(n.tagName)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  let n = walker.nextNode();
  while (n) {
    if (n.nodeType === 3) translateText(n);
    else translateAttrs(n);
    n = walker.nextNode();
  }
};

const onMutations = (mutations) => {
  for (const m of mutations) {
    if (m.type === "characterData") translateText(m.target);
    else if (m.type === "attributes") translateAttrs(m.target);
    else m.addedNodes.forEach((n) => translateTree(n));
  }
};

const startObserver = () => {
  if (observer || typeof MutationObserver === "undefined") return;
  observer = new MutationObserver(onMutations);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });
};

const applyLang = (lang) => {
  currentLang = lang;
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  startObserver();
  translateTree(document.body);
};

export const getLang = () => currentLang;

export const setLang = (lang) => {
  const next = lang === "hi" ? "hi" : "en";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage may be blocked — language still switches for this visit */
  }
  applyLang(next);
  listeners.forEach((fn) => fn(next));
};

export const initI18n = () => {
  let saved = "en";
  try {
    saved = localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";
  } catch {
    /* ignore */
  }
  currentLang = saved;
  document.documentElement.lang = saved;
  const boot = () => {
    startObserver();
    if (saved === "hi") translateTree(document.body);
  };
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot);
};

export const useLang = () => {
  const [lang, setL] = useState(currentLang);
  useEffect(() => {
    listeners.add(setL);
    setL(currentLang);
    return () => listeners.delete(setL);
  }, []);
  return [lang, setLang];
};
