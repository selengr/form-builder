"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";

type BuilderViewModeContextValue = {
  isAdminReview: boolean;
};

const BuilderViewModeContext = createContext<BuilderViewModeContextValue>({
  isAdminReview: false,
});

export function BuilderViewModeProvider({
  isAdminReview,
  children,
}: {
  isAdminReview: boolean;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ isAdminReview }), [isAdminReview]);
  return (
    <BuilderViewModeContext.Provider value={value}>
      {children}
    </BuilderViewModeContext.Provider>
  );
}

export function useBuilderViewMode() {
  return useContext(BuilderViewModeContext);
}
