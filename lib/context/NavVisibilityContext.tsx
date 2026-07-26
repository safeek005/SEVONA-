"use client";

import { createContext, useCallback, useContext, useState } from "react";

interface NavVisibilityState {
  visible: boolean;
}

interface NavVisibilityContextValue extends NavVisibilityState {
  setNavVisible: (visible: boolean) => void;
}

/**
 * Default is `visible: false` — correct for the homepage's initial
 * "loading" stage. Every other route ignores this default entirely
 * (see NavMount, which forces visible=true off the homepage) so it
 * never causes a flash there.
 */
const NavVisibilityContext = createContext<NavVisibilityContextValue>({
  visible: false,
  setNavVisible: () => {},
});

export function NavVisibilityProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const setNavVisible = useCallback((v: boolean) => setVisible(v), []);
  return <NavVisibilityContext.Provider value={{ visible, setNavVisible }}>{children}</NavVisibilityContext.Provider>;
}

export function useNavVisibility() {
  return useContext(NavVisibilityContext);
}
