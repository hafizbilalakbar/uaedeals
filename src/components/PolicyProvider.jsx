import React, { createContext, useCallback, useContext, useState } from "react";
import PolicyModal from "./ui/PolicyModal";
import { policyDocs } from "../config/policies";

const PolicyContext = createContext(null);

export function usePolicy() {
  const ctx = useContext(PolicyContext);
  if (!ctx) throw new Error("usePolicy must be used within <PolicyProvider>");
  return ctx;
}

export default function PolicyProvider({ children }) {
  const [policy, setPolicy] = useState(null);

  const openPolicy = useCallback((id) => {
    setPolicy(policyDocs[id] || null);
  }, []);
  const closePolicy = useCallback(() => setPolicy(null), []);

  return (
    <PolicyContext.Provider value={{ openPolicy, closePolicy }}>
      {children}
      <PolicyModal open={Boolean(policy)} doc={policy} onClose={closePolicy} />
    </PolicyContext.Provider>
  );
}