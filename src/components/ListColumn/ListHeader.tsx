import { useState } from "react";
import { List } from "@/types/kanban";
import { useBoard } from "@/context/BoardContext";
import { useListMenu } from "@/hooks/useListMenu";
import { ListMenu } from "./ListMenu";
import styles from "./style.module.scss";

interface ListHeaderProps {
  list: List;
}

export function ListHeader({ list }: ListHeaderProps) {
  const { updateListTitle } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(list.title);
  const { isOpen, view, openMenu, closeMenu, goToView } = useListMenu();

  const handleTitleBlur = () => {
    setIsEditing(false);
    if (title.trim() && title !== list.title) {
      updateListTitle(list.id, title.trim());
    } else {
      setTitle(list.title);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleTitleBlur();
    if (e.key === "Escape") {
      setIsEditing(false);
      setTitle(list.title);
    }
  };

  return (
    <div className={styles.header}>
      {isEditing ? (
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleTitleBlur}
          onKeyDown={handleTitleKeyDown}
        />
      ) : (
        <h3 onClick={() => setIsEditing(true)}>{list.title}</h3>
      )}

      <button type="button" className={styles.menuBtn} onClick={openMenu}>
        •••
      </button>

      {isOpen && (
        <>
          <div className={styles.overlay} onClick={closeMenu} />
          <ListMenu
            view={view}
            onClose={closeMenu}
            onNavigate={goToView}
            listId={list.id}
          />
        </>
      )}
    </div>
  );
}
