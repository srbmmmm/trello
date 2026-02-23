"use client";

import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useBoard } from "@/context/BoardContext";
import { ListColumn } from "@/components/ListColumn";
import { CardModal } from "@/components/CardModal";
import { useBoardTitle } from "@/hooks/useBoardTitle";
import { useAddList } from "@/hooks/useAddList";
import styles from "./style.module.scss";
import { useState } from "react";

function BoardTitle() {
  const { boardTitle } = useBoard();
  const {
    isEditing,
    tempTitle,
    setTempTitle,
    startEditing,
    saveTitle,
    handleKeyDown,
  } = useBoardTitle();

  if (isEditing) {
    return (
      <input
        className={styles.boardTitleInput}
        autoFocus
        value={tempTitle}
        onChange={(e) => setTempTitle(e.target.value)}
        onBlur={saveTitle}
        onKeyDown={handleKeyDown}
        style={{ width: `${Math.max(tempTitle.length * 12, 150)}px` }}
      />
    );
  }

  return (
    <div className={styles.boardTitle} onClick={startEditing}>
      {boardTitle}
    </div>
  );
}

export function Board() {
  const { boardData } = useBoard();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [activeListId, setActiveListId] = useState<string | null>(null);

  const {
    isAdding: isAddingList,
    title: newListTitle,
    setTitle: setNewListTitle,
    startAdding: startAddingList,
    cancelAdding: cancelAddingList,
    submitList: handleAddList,
    handleKeyDown: handleListKeyDown,
  } = useAddList();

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
          <BoardTitle />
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
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddList();
                }}
              >
                <input
                  autoFocus
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                  onKeyDown={handleListKeyDown}
                  placeholder="Enter list title..."
                />
                <div className={styles.actions}>
                  <button type="submit" className={styles.addButton}>
                    Add List
                  </button>
                  <button
                    type="button"
                    className={styles.cancelButton}
                    onClick={cancelAddingList}
                  >
                    ×
                  </button>
                </div>
              </form>
            ) : (
              <button
                className={styles.placeholderBtn}
                onClick={startAddingList}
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
