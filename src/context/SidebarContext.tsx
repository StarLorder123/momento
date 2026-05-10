"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

interface SidebarContextValue {
  leftOpen: boolean;
  rightOpen: boolean;
  toggleLeft: () => void;
  toggleRight: () => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

interface SidebarProviderProps {
  children: ReactNode;
}

export function SidebarProvider({ children }: SidebarProviderProps) {
  const [leftOpen, setLeftOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("momento-left-open") !== "false";
  });
  const [rightOpen, setRightOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const val = localStorage.getItem("momento-right-open");
    return val !== null ? val !== "false" : true;
  });

  useEffect(() => {
    localStorage.setItem("momento-left-open", String(leftOpen));
  }, [leftOpen]);

  useEffect(() => {
    localStorage.setItem("momento-right-open", String(rightOpen));
  }, [rightOpen]);

  const toggleLeft = useCallback(() => setLeftOpen((v) => !v), []);
  const toggleRight = useCallback(() => setRightOpen((v) => !v), []);

  const contextValue: SidebarContextValue = {
    leftOpen,
    rightOpen,
    toggleLeft,
    toggleRight,
  };

  return (
    <SidebarContext.Provider value={contextValue}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar(): SidebarContextValue {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}
