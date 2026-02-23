import { useState } from "react";
import { useBoard } from "@/context/BoardContext";

export function useAddList() {
  const { addList } = useBoard();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");

  const startAdding = () => setIsAdding(true);
  const cancelAdding = () => {
    setIsAdding(false);
    setTitle("");
  };

  const submitList = () => {
    if (title.trim()) {
      addList(title.trim());
      setTitle("");
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") submitList();
    if (e.key === "Escape") cancelAdding();
  };

  return {
    isAdding,
    title,
    setTitle,
    startAdding,
    cancelAdding,
    submitList,
    handleKeyDown,
  };
}
