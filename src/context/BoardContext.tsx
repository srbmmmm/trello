"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { BoardData, List, Card } from "@/types/kanban";
import { INITIAL_BOARD_DATA, INITIAL_BOARD_TITLE } from "@/data/initialBoard";

interface BoardContextType {
  boardData: BoardData;
  isLoaded: boolean;
  boardTitle: string;
  updateBoardTitle: (title: string) => void;
  addList: (title: string) => void;
  updateListTitle: (listId: string, title: string) => void;
  deleteList: (listId: string) => void;
  clearListCards: (listId: string) => void;
  addCard: (listId: string, title: string) => void;
  deleteCard: (listId: string, cardId: string) => void;
  addComment: (listId: string, cardId: string, text: string) => void;
  moveCard: (
    sourceListId: string,
    targetListId: string,
    dragIndex: number,
    hoverIndex: number,
  ) => void;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

const STORAGE_KEY = "kanban-board-v1";
const TITLE_KEY = "kanban-board-title-v1";

export const BoardProvider = ({ children }: { children: React.ReactNode }) => {
  const [boardData, setBoardData] = useState<BoardData>({ lists: [] });
  const [boardTitle, setBoardTitle] = useState(INITIAL_BOARD_TITLE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedData = localStorage.getItem(STORAGE_KEY);
      const savedTitle = localStorage.getItem(TITLE_KEY);

      if (savedData) {
        try {
          setBoardData(JSON.parse(savedData));
        } catch (e) {
          console.error("Failed to parse saved data, using initial data", e);
          setBoardData(INITIAL_BOARD_DATA);
        }
      } else {
        // No saved data, use initial data
        setBoardData(INITIAL_BOARD_DATA);
      }
      if (savedTitle) {
        setBoardTitle(savedTitle);
      } else {
        // No saved title, use initial data
        setBoardTitle(INITIAL_BOARD_TITLE);
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boardData));
      localStorage.setItem(TITLE_KEY, boardTitle);
    }
  }, [boardData, boardTitle, isLoaded]);

  // --- ACTIONS ---

  const updateBoardTitle = (title: string) => setBoardTitle(title);

  const addList = (title: string) => {
    const newList: List = { id: Date.now().toString(), title, cards: [] };
    setBoardData((prev) => ({ lists: [...prev.lists, newList] }));
  };

  const updateListTitle = (listId: string, title: string) => {
    setBoardData((prev) => ({
      lists: prev.lists.map((l) => (l.id === listId ? { ...l, title } : l)),
    }));
  };

  const deleteList = (listId: string) => {
    setBoardData((prev) => ({
      lists: prev.lists.filter((l) => l.id !== listId),
    }));
  };

  const clearListCards = (listId: string) => {
    setBoardData((prev) => ({
      lists: prev.lists.map((l) => (l.id === listId ? { ...l, cards: [] } : l)),
    }));
  };

  const addCard = (listId: string, title: string) => {
    const newCard: Card = { id: Date.now().toString(), title, comments: [] };
    setBoardData((prev) => ({
      lists: prev.lists.map((l) =>
        l.id === listId ? { ...l, cards: [...l.cards, newCard] } : l,
      ),
    }));
  };

  const deleteCard = (listId: string, cardId: string) => {
    setBoardData((prev) => ({
      lists: prev.lists.map((l) =>
        l.id === listId
          ? { ...l, cards: l.cards.filter((c) => c.id !== cardId) }
          : l,
      ),
    }));
  };

  const addComment = (listId: string, cardId: string, text: string) => {
    setBoardData((prev) => ({
      lists: prev.lists.map((l) => {
        if (l.id !== listId) return l;
        return {
          ...l,
          cards: l.cards.map((c) => {
            if (c.id !== cardId) return c;
            return {
              ...c,
              comments: [
                ...c.comments,
                { id: Date.now().toString(), text, createdAt: Date.now() },
              ],
            };
          }),
        };
      }),
    }));
  };

  // NEW: Logic to reorder cards safely
  const moveCard = (
    sourceListId: string,
    targetListId: string,
    dragIndex: number,
    hoverIndex: number,
  ) => {
    setBoardData((prev) => {
      const newLists = prev.lists.map((l) => ({ ...l, cards: [...l.cards] }));
      const sourceList = newLists.find((l) => l.id === sourceListId);
      const targetList = newLists.find((l) => l.id === targetListId);

      if (!sourceList || !targetList) return prev;

      const [draggedCard] = sourceList.cards.splice(dragIndex, 1);
      targetList.cards.splice(hoverIndex, 0, draggedCard);

      return { lists: newLists };
    });
  };

  if (!isLoaded)
    return <div style={{ height: "100vh", backgroundColor: "#0079bf" }} />;

  return (
    <BoardContext.Provider
      value={{
        boardData,
        isLoaded,
        boardTitle,
        updateBoardTitle,
        addList,
        updateListTitle,
        deleteList,
        clearListCards,
        addCard,
        deleteCard,
        addComment,
        moveCard,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export const useBoard = () => {
  const context = useContext(BoardContext);
  if (!context) throw new Error("useBoard must be used within a BoardProvider");
  return context;
};
