"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Theme = "light" | "dark";
type Style = "A" | "B";

interface ThemeCtx {
  theme: Theme;
  style: Style;
  setTheme: (t: Theme) => void;
  setStyle: (s: Style) => void;
}

const ctx = createContext<ThemeCtx>({
  theme: "light",
  style: "A",
  setTheme: () => {},
  setStyle: () => {},
});

export function useRippleTheme() {
  return useContext(ctx);
}

export function RippleThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [style, setStyle] = useState<Style>("A");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.setAttribute("data-style", style);
    localStorage.setItem("ripple-theme", theme);
    localStorage.setItem("ripple-style", style);
  }, [theme, style]);

  return <ctx.Provider value={{ theme, style, setTheme, setStyle }}>{children}</ctx.Provider>;
}

export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            var theme = localStorage.getItem("ripple-theme") || "light";
            var style = localStorage.getItem("ripple-style") || "A";
            document.documentElement.classList.toggle("dark", theme === "dark");
            document.documentElement.setAttribute("data-style", style);
          })();
        `,
      }}
    />
  );
}
