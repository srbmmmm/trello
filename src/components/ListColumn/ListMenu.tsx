import { useBoard } from "@/context/BoardContext";
import styles from "./style.module.scss";

interface ListMenuProps {
  view: "main" | "delete_list" | "delete_cards";
  onClose: () => void;
  onNavigate: (view: "main" | "delete_list" | "delete_cards") => void;
  listId: string;
}

export function ListMenu({ view, onClose, onNavigate, listId }: ListMenuProps) {
  const { deleteList, clearListCards } = useBoard();

  const handleDeleteList = () => {
    deleteList(listId);
    onClose();
  };

  const handleDeleteCards = () => {
    clearListCards(listId);
    onClose();
  };

  const renderContent = () => {
    if (view === "main") {
      return (
        <div className={styles.menuList}>
          <button type="button" onClick={() => onNavigate("delete_list")}>
            Delete List
          </button>
          <button type="button" onClick={() => onNavigate("delete_cards")}>
            Delete All Cards
          </button>
        </div>
      );
    }

    const isDeleteList = view === "delete_list";
    const warningText = isDeleteList
      ? "All actions will be removed from the activity feed and you won’t be able to re-open the list. There is no undo."
      : "This will remove all the cards in this list from the board.";

    return (
      <div className={`${styles.menuContent} ${styles.warningContent}`}>
        <p>{warningText}</p>
        <button
          type="button"
          className={styles.dangerBtn}
          onClick={isDeleteList ? handleDeleteList : handleDeleteCards}
        >
          {isDeleteList ? "Delete list" : "Delete all"}
        </button>
      </div>
    );
  };

  return (
    <div className={styles.menuPopup}>
      <div className={styles.menuHeader}>
        {view !== "main" ? (
          <button type="button" onClick={() => onNavigate("main")}>
            &lt;
          </button>
        ) : (
          <div />
        )}
        <span className={styles.headerTitle}>
          {view === "main"
            ? "List Actions"
            : view === "delete_list"
              ? "Delete List"
              : "Delete All Cards"}
        </span>
        <button type="button" onClick={onClose}>
          ✖
        </button>
      </div>
      {renderContent()}
    </div>
  );
}
