import { useState, useEffect } from "react";
import { useBoard } from "@/context/BoardContext";

export function useBoardTitle() {
  const { boardTitle, updateBoardTitle } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState(boardTitle);

  useEffect(() => {
    setTempTitle(boardTitle);
  }, [boardTitle]);

  const startEditing = () => setIsEditing(true);
  const cancelEditing = () => {
    setIsEditing(false);
    setTempTitle(boardTitle);
  };
  const saveTitle = () => {
    if (tempTitle.trim()) {
      updateBoardTitle(tempTitle);
    } else {
      setTempTitle(boardTitle);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") saveTitle();
  };

  return {
    isEditing,
    tempTitle,
    setTempTitle,
    startEditing,
    cancelEditing,
    saveTitle,
    handleKeyDown,
  };
}
