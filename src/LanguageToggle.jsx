import { useLang } from "./i18n";

/* English | हिन्दी switch. Default is English. */
const LanguageToggle = ({ className = "", tone = "dark" }) => {
  const [lang, setLang] = useLang();

  const wrap =
    tone === "dark"
      ? "border-brand-gold/40 bg-white/5"
      : "border-[#b8893b]/50 bg-white/70";
  const on =
    tone === "dark"
      ? "bg-brand-gold text-brand-ink"
      : "bg-[#b8893b] text-white";
  const off =
    tone === "dark"
      ? "text-brand-champagne/80 hover:text-brand-gold"
      : "text-stone-700 hover:text-[#8a6420]";

  const btn = (code, label, aria) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      aria-label={aria}
      translate="no"
      className={`notranslate px-3 py-1 text-xs font-semibold rounded-full transition-colors duration-300 cursor-pointer ${
        lang === code ? on : off
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      role="group"
      aria-label="Language"
      translate="no"
      className={`notranslate inline-flex items-center rounded-full border p-0.5 ${wrap} ${className}`}
    >
      {btn("en", "EN", "English")}
      {btn("hi", "हिन्दी", "हिन्दी")}
    </div>
  );
};

export default LanguageToggle;
