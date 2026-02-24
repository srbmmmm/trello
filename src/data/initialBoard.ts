import { BoardData } from "@/types/kanban";

export const INITIAL_BOARD_TITLE = "My Kanban Board";

export const INITIAL_BOARD_DATA: BoardData = {
  lists: [
    {
      id: "list-1",
      title: "To Do",
      cards: [
        {
          id: "card-1",
          title: "Design new logo",
          comments: [
            {
              id: "comment-1",
              text: "We need this by Friday",
              createdAt: Date.now() - 86400000, // yesterday
            },
          ],
        },
        {
          id: "card-2",
          title: "Write documentation",
          comments: [],
        },
      ],
    },
    {
      id: "list-2",
      title: "In Progress",
      cards: [
        {
          id: "card-3",
          title: "Implement drag-and-drop",
          comments: [
            {
              id: "comment-2",
              text: "Using react-dnd",
              createdAt: Date.now() - 172800000, // two days ago
            },
          ],
        },
      ],
    },
    {
      id: "list-3",
      title: "Done",
      cards: [
        {
          id: "card-4",
          title: "Set up project",
          comments: [],
        },
      ],
    },
  ],
};
