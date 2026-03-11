// components/language-provider.js
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import en from "@/locales/en";
import ar from "@/locales/ar";

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children, locale: initialLocale = "en" }) {
  const [locale, setLocaleState] = useState(initialLocale);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname() || "";

  useEffect(() => {
    setMounted(true);

    try {
      // Load saved language from localStorage on mount
      const savedLanguage = localStorage.getItem("language");
      if (savedLanguage && (savedLanguage === "en" || savedLanguage === "ar")) {
        setLocaleState(savedLanguage);
        document.cookie = `NEXT_LOCALE=${savedLanguage}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = savedLanguage;
      }
    } catch (error) {
      console.error("Error accessing localStorage:", error);
    }
  }, []);

  const setLocale = (newLocale) => {
    try {
      // Save to localStorage
      localStorage.setItem("language", newLocale);

      // Save to cookie for middleware
      document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;

      // Update HTML attributes immediately
      document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = newLocale;

      // Update state immediately
      setLocaleState(newLocale);

      // Get the current path without locale
      let pathWithoutLocale = "/";
      if (pathname) {
        const pathSegments = pathname
          .split("/")
          .filter((segment) => segment !== "");
        if (pathSegments.length > 0) {
          const firstSegment = pathSegments[0];
          if (firstSegment === "en" || firstSegment === "ar") {
            pathWithoutLocale = "/" + pathSegments.slice(1).join("/");
          } else {
            pathWithoutLocale = pathname;
          }
        }
      }

      if (pathWithoutLocale === "" || pathWithoutLocale === "//") {
        pathWithoutLocale = "/";
      }

      // Navigate to the new locale path
      const newPath = `/${newLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
      router.push(newPath);
    } catch (error) {
      console.error("Error setting locale:", error);
    }
  };

  const t = (key) => {
    try {
      const translations = locale === "en" ? en : ar;
      return key.split(".").reduce((obj, k) => obj?.[k], translations) || key;
    } catch (error) {
      return key;
    }
  };

  // Don't render children until after mounting to prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
