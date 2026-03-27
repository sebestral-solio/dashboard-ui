"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Section = {
  id: string;
  name: string;
  label: string;
};

const SECTIONS: Section[] = [
  { id: "S2", name: "Koramangala S2", label: "Active Section" },
  { id: "J5", name: "Jayanagar J5", label: "Managed Section" },
  { id: "I1", name: "Indiranagar I1", label: "Managed Section" },
];

interface SectionContextType {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  sections: Section[];
}

const SectionContext = createContext<SectionContextType | undefined>(undefined);

export function SectionProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<Section>(SECTIONS[0]);

  return (
    <SectionContext.Provider value={{ activeSection, setActiveSection, sections: SECTIONS }}>
      {children}
    </SectionContext.Provider>
  );
}

export function useSection() {
  const context = useContext(SectionContext);
  if (context === undefined) {
    throw new Error("useSection must be used within a SectionProvider");
  }
  return context;
}
