import { useEffect, useState } from 'react'
import './App.css'
import { Container } from './components/ui/Container'
import { TodoList } from './components/ui/TodoList'
import Loading from './components/ui/Loading'
import { TodoItem } from './components/ui/TodoItem'
import type { ITodo } from './types/todo'
import { CreateForm } from './components/ui/CreateForm'
import { Tabs } from './components/ui/Tabs'

function App() {
  const [todos, setTodos] = useState<ITodo[]>(() => {
    const savedTodos = localStorage.getItem("todos")
     return savedTodos ? JSON.parse(savedTodos) : []
  })
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [filter, setFilter] = useState<"all" | "notCompleted" | "completed">('all')
  useEffect(() => {
    if (todos.length === 0) {
      const getTodos = async () => {
        setIsLoading(true)
        try {
          const response = await fetch("/data/todos.json")
          const data = await response.json()
          setTodos(data)
        } catch (error) {
          console.error("Ошибка загрузки:", error)
        } finally {
          setIsLoading(false)
        }
      }
      getTodos()
    }
  }, []) 

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const toggleCompleted = (id: number) => {
    setTodos(prev => prev.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  const handleDelete = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const handleCreate = (todo: ITodo) => {
    setTodos(prev => [...prev, todo])
  }

  const handleFilter = (currentFilter: "all" | "notCompleted" | "completed") => {
    setFilter(currentFilter)
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "all") return true
    if (filter === "notCompleted") return !todo.completed
    if (filter === "completed") return todo.completed
  })



  return (
    <>
      <section>
        <Container>
          <h1 className="title">Todo List App</h1>
          <CreateForm onCreate={handleCreate} />
          <Tabs filter={filter} onFilter={handleFilter} />
          <div>
            {
              isLoading && <Loading />
            }
            {!isLoading && todos && <TodoList>
              {
                filteredTodos.map((el) => (
                  <TodoItem onDelete={handleDelete} onToggle={toggleCompleted} key={el.id} todo={el} />
                ))
              }
            </TodoList>}
          </div>


        </Container>
      </section>
    </>
  )
}

export default App
