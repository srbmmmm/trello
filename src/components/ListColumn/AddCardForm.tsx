import { useAddCard } from "@/hooks/useAddCard";
import styles from "./style.module.scss";

interface AddCardFormProps {
  listId: string;
}

export function AddCardForm({ listId }: AddCardFormProps) {
  const {
    isAdding,
    title,
    setTitle,
    startAdding,
    cancelAdding,
    submitCard,
    handleKeyDown,
  } = useAddCard(listId);

  if (!isAdding) {
    return (
      <button type="button" className={styles.openAddBtn} onClick={startAdding}>
        + Add another card
      </button>
    );
  }

  return (
    <div className={styles.addArea}>
      <input
        autoFocus
        placeholder="Enter a title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.addBtn} onClick={submitCard}>
          Add Card
        </button>
        <button
          type="button"
          className={styles.cancelBtn}
          onClick={cancelAdding}
        >
          ×
        </button>
      </div>
    </div>
  );
}
