"use client";

import { Moon, Sun, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function DarkModeToggle() {
  // Use lazy initialization to read from DOM only once
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    const checkDarkMode = () => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    };
    
    // Initial check
    checkDarkMode();
    
    // Watch for class changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    
    return () => observer.disconnect();
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
    // Use functional update to ensure we get the latest state
    setDarkMode((prev) => !prev);
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <Button
        onClick={toggleDarkMode}
        variant="outline"
        size="icon"
        className="w-12 h-12 rounded-full bg-white dark:bg-[#1C1D1B] shadow-xl border border-white dark:border-slate-800 text-slate-500 hover:text-black dark:hover:text-white transition-colors"
      >
        {darkMode ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </Button>
      <Button
        size="icon"
        className="w-12 h-12 rounded-full bg-black dark:bg-white shadow-xl shadow-black/30 dark:shadow-white/30 text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
      </Button>
    </div>
  );
}

