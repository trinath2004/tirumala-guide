import { useCallback, useEffect } from "react";
import { en, te } from "./translations";
import { useStored } from "../lib/useStored";

const DICTS = { en, te };

/** Language switch (English / Telugu). The choice is remembered on this device. */
export function useLang() {
  const [stored, setStored] = useStored("lang", "en");
  const lang = stored === "te" ? "te" : "en";
  const t = useCallback((key) => DICTS[lang][key] ?? en[key] ?? key, [lang]);
  const setLang = useCallback((l) => setStored(l === "te" ? "te" : "en"), [setStored]);
  return { lang, t, setLang };
}

/** Keeps <html lang> in step with the chosen language (helps screen readers and fonts). */
export function useHtmlLang(lang) {
  useEffect(() => {
    document.documentElement.lang = lang === "te" ? "te" : "en";
  }, [lang]);
}
