import clsx from "clsx";
import type { ITodo } from "../../types/todo";
import styles from "./TodoItem.module.css";
import { Trash2 } from "lucide-react";

interface ITodoItem {
    todo: ITodo
    onToggle: (id: number) => void
    onDelete: (id: number) => void
}
export function TodoItem({ todo, onToggle, onDelete }: ITodoItem) {
    const { title, completed, id } = todo
    return (
        <li>
            <div className={styles.todoContainer}>
                <div className={styles.todoLeft}>
                    <button onClick={() => onToggle(id)} type="button" className={clsx(styles.btnCompleted, {
                        [styles.isCompleted]: completed
                    })}>

                    </button>
                    <div>
                        <h3>{title}</h3>
                    </div>
                </div>
                <div>
                    <button onClick={() => onDelete(id)} type="button" className={styles.btnRemove}>
                        <Trash2  size={20}/>
                    </button>
                </div>
            </div>
        </li>
    );
}