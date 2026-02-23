"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { BoardData, List, Card } from "@/types/kanban";

interface BoardContextType {
  boardData: BoardData;
  addList: (title: string) => void;
  deleteList: (listId: string) => void;
  addCard: (listId: string, title: string) => void;
  deleteCard: (listId: string, cardId: string) => void;
  addComment: (listId: string, cardId: string, text: string) => void;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

const STORAGE_KEY = "kanban-board-v1";

export const BoardProvider = ({ children }: { children: React.ReactNode }) => {
  // Initialize State
  const [boardData, setBoardData] = useState<BoardData>({ lists: [] });
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage on Mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBoardData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse board data", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage whenever boardData changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boardData));
    }
  }, [boardData, isLoaded]);

  // --- ACTIONS ---

  const addList = (title: string) => {
    const newList: List = {
      id: Date.now().toString(),
      title,
      cards: [],
    };
    setBoardData((prev) => ({ lists: [...prev.lists, newList] }));
  };

  const deleteList = (listId: string) => {
    setBoardData((prev) => ({
      lists: prev.lists.filter((l) => l.id !== listId),
    }));
  };

  const addCard = (listId: string, title: string) => {
    const newCard: Card = {
      id: Date.now().toString(),
      title,
      comments: [],
    };

    setBoardData((prev) => {
      const newLists = prev.lists.map((list) => {
        if (list.id === listId) {
          return { ...list, cards: [...list.cards, newCard] };
        }
        return list;
      });
      return { lists: newLists };
    });
  };

  const deleteCard = (listId: string, cardId: string) => {
    setBoardData((prev) => {
      const newLists = prev.lists.map((list) => {
        if (list.id === listId) {
          return { ...list, cards: list.cards.filter((c) => c.id !== cardId) };
        }
        return list;
      });
      return { lists: newLists };
    });
  };

  const addComment = (listId: string, cardId: string, text: string) => {
    setBoardData((prev) => {
      const newLists = prev.lists.map((list) => {
        if (list.id === listId) {
          const newCards = list.cards.map((card) => {
            if (card.id === cardId) {
              return {
                ...card,
                comments: [
                  ...card.comments,
                  { id: Date.now().toString(), text, createdAt: Date.now() },
                ],
              };
            }
            return card;
          });
          return { ...list, cards: newCards };
        }
        return list;
      });
      return { lists: newLists };
    });
  };

  if (!isLoaded) return null;

  return (
    <BoardContext.Provider
      value={{
        boardData,
        addList,
        deleteList,
        addCard,
        deleteCard,
        addComment,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

// Custom Hook to use the Context
export const useBoard = () => {
  const context = useContext(BoardContext);
  if (!context) throw new Error("useBoard must be used within a BoardProvider");
  return context;
};
