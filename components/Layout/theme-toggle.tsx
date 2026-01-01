"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="w-10 h-10 flex items-center justify-center border border-border rounded-lg bg-transparent hover:bg-white/10 hover:border-white/30 transition-all">
        <Sun className="h-4.5 w-4.5" />
      </button>
    );
  }

  return (
    <button
      className="w-10 h-10 flex items-center justify-center border border-border rounded-lg bg-transparent hover:bg-white/10 hover:border-white/30 transition-all"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? (
        <Sun className="h-4.5 w-4.5 text-foreground" />
      ) : (
        <Moon className="h-4.5 w-4.5 text-foreground" />
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
