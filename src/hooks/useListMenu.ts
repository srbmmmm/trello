// hooks/useListMenu.ts
import { useState } from "react";

type MenuView = "main" | "delete_list" | "delete_cards";

export function useListMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<MenuView>("main");

  const openMenu = () => {
    setView("main");
    setIsOpen(true);
  };
  const closeMenu = () => setIsOpen(false);
  const goToView = (newView: MenuView) => setView(newView);

  return { isOpen, view, openMenu, closeMenu, goToView };
}
