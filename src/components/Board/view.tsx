"use client";

import { useState } from "react";
import { useBoard } from "@/context/BoardContext";
import { ListColumn } from "@/components/ListColumn";
import { CardModal } from "@/components/CardModal";
import styles from "./style.module.scss";

export function Board() {
  const { boardData, addList } = useBoard();
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");

  // Modal State
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [activeListId, setActiveListId] = useState<string | null>(null);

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

  const closeCard = () => {
    setActiveCardId(null);
    setActiveListId(null);
  };

  // Find active card data for modal
  const activeCard =
    activeListId && activeCardId
      ? boardData.lists
          .find((l) => l.id === activeListId)
          ?.cards.find((c) => c.id === activeCardId)
      : null;

  return (
    <div className={styles.boardContainer}>
      <div className={styles.topBar}>Demo Board</div>

      <div className={styles.canvas}>
        {boardData.lists.map((list) => (
          <ListColumn
            key={list.id}
            list={list}
            onCardClick={(cardId) => openCard(list.id, cardId)}
          />
        ))}

        {/* Add List Section */}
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

      {/* Detail Modal */}
      {activeCard && activeListId && (
        <CardModal
          card={activeCard}
          listId={activeListId}
          onClose={closeCard}
        />
      )}
    </div>
  );
}
