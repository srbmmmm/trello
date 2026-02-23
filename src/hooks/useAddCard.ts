// hooks/useAddCard.ts
import { useState } from "react";
import { useBoard } from "@/context/BoardContext";

export function useAddCard(listId: string) {
  const { addCard } = useBoard();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");

  const startAdding = () => setIsAdding(true);
  const cancelAdding = () => {
    setIsAdding(false);
    setTitle("");
  };
  const submitCard = () => {
    if (title.trim()) {
      addCard(listId, title.trim());
      setTitle("");
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") submitCard();
    if (e.key === "Escape") cancelAdding();
  };

  return {
    isAdding,
    title,
    setTitle,
    startAdding,
    cancelAdding,
    submitCard,
    handleKeyDown,
  };
}
