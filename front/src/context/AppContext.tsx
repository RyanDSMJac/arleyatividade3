import React, { createContext, useState, useContext } from "react";

type SuggestionContextType = {
  suggestions: number[][];
  addSuggestion: (newSuggestion: number[]) => void;
};

const SuggestionContext = createContext<SuggestionContextType | undefined>(undefined);

export const SuggestionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [suggestions, setSuggestions] = useState<number[][]>([]);

  const addSuggestion = (newSuggestion: number[]) => {
    setSuggestions((prev) => [...prev, newSuggestion]);
  };

  return (
    <SuggestionContext.Provider value={{ suggestions, addSuggestion }}>
      {children}
    </SuggestionContext.Provider>
  );
};

export const useSuggestion = () => {
  const context = useContext(SuggestionContext);
  if (!context) throw new Error("useSuggestion must be used within SuggestionProvider");
  return context;
};