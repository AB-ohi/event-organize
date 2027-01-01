"use client";

import { createContext, useContext } from "react";

export const LocaleContext = createContext({
  locale: "en",
  setLocale: () => {},
  t: (value) => value,
});

export function useLocale() {
  return useContext(LocaleContext);
}
