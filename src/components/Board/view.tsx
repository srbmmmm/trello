"use client";

import { useState, useEffect } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useBoard } from "@/context/BoardContext";
import { ListColumn } from "@/components/ListColumn";
import { CardModal } from "@/components/CardModal";
import styles from "./style.module.scss";

export function Board() {
  const { boardData, addList, boardTitle, updateBoardTitle } = useBoard();

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(boardTitle);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [activeListId, setActiveListId] = useState<string | null>(null);

  useEffect(() => {
    setTempTitle(boardTitle);
  }, [boardTitle]);

  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    if (tempTitle.trim() !== "") updateBoardTitle(tempTitle);
    else setTempTitle(boardTitle);
  };

  const handleAddList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;
    addList(newListTitle);
    setNewListTitle("");
    setIsAddingList(false);
  };

  const openCard = (listId: string, cardId: string) => {
    setActiveListId(listId);
    setActiveCardId(cardId);
  };

  const activeCard =
    activeListId && activeCardId
      ? boardData.lists
          .find((l) => l.id === activeListId)
          ?.cards.find((c) => c.id === activeCardId)
      : null;

  return (
    <DndProvider backend={HTML5Backend}>
      <div className={styles.boardContainer}>
        <div className={styles.topBar}>
          {isEditingTitle ? (
            <input
              className={styles.boardTitleInput}
              autoFocus
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              onBlur={handleTitleBlur}
              onKeyDown={(e) => e.key === "Enter" && handleTitleBlur()}
              style={{ width: `${Math.max(tempTitle.length * 12, 150)}px` }}
            />
          ) : (
            <div
              className={styles.boardTitle}
              onClick={() => setIsEditingTitle(true)}
            >
              {boardTitle}
            </div>
          )}
        </div>

        <div className={styles.canvas}>
          {boardData.lists.map((list) => (
            <ListColumn
              key={list.id}
              list={list}
              onCardClick={(cardId) => openCard(list.id, cardId)}
            />
          ))}

          <div className={styles.addListWrapper}>
            {isAddingList ? (
              <form onSubmit={handleAddList}>
                <input
                  autoFocus
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                  placeholder="Enter list title..."
                />
                <button type="submit">Add List</button>
              </form>
            ) : (
              <button
                className={styles.placeholderBtn}
                onClick={() => setIsAddingList(true)}
              >
                + Add another list
              </button>
            )}
          </div>
        </div>

        {activeCard && activeListId && (
          <CardModal
            card={activeCard}
            listId={activeListId}
            onClose={() => {
              setActiveCardId(null);
              setActiveListId(null);
            }}
          />
        )}
      </div>
    </DndProvider>
  );
}
