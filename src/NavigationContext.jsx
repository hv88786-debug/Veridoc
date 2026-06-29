import { createContext, useContext } from "react";

export const NavigationContext = createContext({
  navigate: () => {},
  location: "/",
});

export const useNav = () => useContext(NavigationContext);
