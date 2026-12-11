"use client";

import { createContext, useCallback, useContext, useState } from "react";

interface NavVisibilityState {
  visible: boolean;
}

interface NavVisibilityContextValue extends NavVisibilityState {
  setNavVisible: (visible: boolean) => void;
}

const NavVisibilityContext = createContext<NavVisibilityContextValue>({
  visible: true,
  setNavVisible: () => {},
});

export function NavVisibilityProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);
  const setNavVisible = useCallback((v: boolean) => setVisible(v), []);
  return <NavVisibilityContext.Provider value={{ visible, setNavVisible }}>{children}</NavVisibilityContext.Provider>;
}

export function useNavVisibility() {
  return useContext(NavVisibilityContext);
}
