import { useState, type SubmitEvent, type ChangeEvent } from "react";
import type { ITodo } from "../../types/todo";
import styles from './CreateForm.module.css'
interface ICreateForm {
    onCreate: (todo: ITodo) => void
}


export function CreateForm({ onCreate }: ICreateForm) {
    const [form, setForm] = useState({
        title: '',
        completed: false,
    })

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()


        if (form.title.trim().length === 0) return

        const newTodo: ITodo = {
            ...form,
            id: Date.now(),
            userId: 1
        }
        onCreate(newTodo)

        setForm({ title: "", completed: false })
    }


    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div>
            <label htmlFor="title" className={styles.label}>Todo:</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="I want to eat"
              className={styles.input}
            />
          </div>
          <button type="submit" className={styles.button}>Create Todo</button>
        </form>
      )
}