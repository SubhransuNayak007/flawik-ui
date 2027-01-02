import { useEffect, useState } from "react";
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from "../../../lib/siteTheme";

export function useTheme() {
  const [theme, setLocal] = useState(() => getSiteTheme());
  useEffect(() => {
    const onTheme = (e) => setLocal(e.detail?.theme || getSiteTheme());
    window.addEventListener(SITE_THEME_EVENT, onTheme);
    return () => window.removeEventListener(SITE_THEME_EVENT, onTheme);
  }, []);
  const setTheme = (next) => {
    const resolved = next === "system" ? "light" : next;
    setSiteTheme(resolved);
    setLocal(resolved);
  };
  return { theme, resolvedTheme: theme, systemTheme: theme, setTheme, themes: ["light", "dark"] };
}
