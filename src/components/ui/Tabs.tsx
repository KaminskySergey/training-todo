
import clsx from 'clsx'
import styles from './Tabs.module.css'

const filters = [
    { label: "all", text: "All" },
    { label: "notCompleted", text: "Not Completed" },
    { label: "completed", text: "Completed" }
]

interface ITabs {
    onFilter: (currentFilter: "all" | "notCompleted" | "completed") => void
    filter: "all" | "notCompleted" | "completed"
}

export function Tabs({ onFilter, filter }: ITabs) {
    return (
        <div className={styles.container}>
            <ul className={styles.tabList}>
                {filters.map((el, idx) => {
                    const isCurrentFilter = filter === el.label

                    return (
                        <li key={idx}>
                            <button
                                type="button"
                                className={clsx(styles.tabButton, {
                                    [styles.tabButtonActive]: isCurrentFilter
                                })}
                                onClick={() => onFilter(el.label as "all" | "notCompleted" | "completed")}
                            >
                                {el.text}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}