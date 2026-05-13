"use client";

import { useState, createContext, useContext, type ReactNode } from "react";
import type { ViewType } from "@/types";

interface AppContextType {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  isRegistered: boolean;
  setIsRegistered: (v: boolean) => void;
  showAuthModal: boolean;
  setShowAuthModal: (v: boolean) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export function useApp() {
  return useContext(AppContext);
}

export function Providers({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [isRegistered, setIsRegistered] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        isRegistered,
        setIsRegistered,
        showAuthModal,
        setShowAuthModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
