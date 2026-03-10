import type { ReactNode } from "react";
import styles from './TodoList.module.css'

interface ITodoList {
    children: ReactNode
}

export function TodoList({ children }: ITodoList) {
    return (
        <ul className={styles.todoList}>
            {children}
        </ul>
    );
}