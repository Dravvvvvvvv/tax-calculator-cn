"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface LicenseState {
  isPro: boolean;
  isLoading: boolean;
  activateLicense: (orderNo: string) => Promise<boolean>;
  logout: () => void;
}

const LicenseContext = createContext<LicenseState | null>(null);

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STORAGE_KEY = "tax_license_order";
const DEV_KEY = "tax_dev_pro";

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function LicenseProvider({ children }: { children: ReactNode }) {
  const [isPro, setIsPro] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化：检查 localStorage 中的已有 license
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setIsPro(true);
    }
    setIsLoading(false);
  }, []);

  // 开发模式快捷键：Ctrl+Shift+P 切换 Pro
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hostname !== "localhost") return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.shiftKey && e.key === "P") {
        e.preventDefault();
        const current = localStorage.getItem(DEV_KEY);
        if (current) {
          localStorage.removeItem(DEV_KEY);
          setIsPro(!!localStorage.getItem(STORAGE_KEY));
        } else {
          localStorage.setItem(DEV_KEY, "true");
          setIsPro(true);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activateLicense = useCallback(async (orderNo: string) => {
    try {
      const res = await fetch("/api/verify-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNo }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem(STORAGE_KEY, orderNo);
        setIsPro(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DEV_KEY);
    setIsPro(false);
  }, []);

  return (
    <LicenseContext.Provider value={{ isPro, isLoading, activateLicense, logout }}>
      {children}
    </LicenseContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useLicense(): LicenseState {
  const ctx = useContext(LicenseContext);
  if (!ctx) {
    throw new Error("useLicense must be used within a <LicenseProvider>");
  }
  return ctx;
}
