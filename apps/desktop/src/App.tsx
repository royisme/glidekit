import { useEffect, useMemo, useState } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { z } from 'zod'
import { env } from './config/env'
import './App.css'

type Runtime = 'tauri' | 'web'
type Filter = 'all' | 'active' | 'done'

type TodoItem = {
  id: string
  text: string
  done: boolean
  createdAt: number
}

const inputSchema = z
  .string()
  .trim()
  .min(1, 'Please enter a todo.')
  .max(120, 'Todo must be 120 characters or fewer.')

const STORAGE_KEY = 'glidekit.todo.items.v1'

const isTauriRuntime = (): boolean =>
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window

const loadTodosFromStorage = (): TodoItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved) as TodoItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const makeTodo = (text: string): TodoItem => ({
  id: crypto.randomUUID(),
  text,
  done: false,
  createdAt: Date.now(),
})

function App() {
  const runtime: Runtime = useMemo(() => (isTauriRuntime() ? 'tauri' : 'web'), [])

  const [rawInput, setRawInput] = useState('')
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [items, setItems] = useState<TodoItem[]>(() => loadTodosFromStorage())
  const [platformInfo, setPlatformInfo] = useState(
    runtime === 'tauri' ? 'Loading native platform info...' : 'Web mode',
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  useEffect(() => {
    if (runtime !== 'tauri') return

    invoke<string>('platform_info')
      .then((message) => setPlatformInfo(message))
      .catch((invokeError) => setPlatformInfo(`Invoke failed: ${String(invokeError)}`))
  }, [runtime])

  const filteredItems = useMemo(() => {
    if (filter === 'active') return items.filter((item) => !item.done)
    if (filter === 'done') return items.filter((item) => item.done)
    return items
  }, [filter, items])

  const stats = useMemo(() => {
    const total = items.length
    const done = items.filter((item) => item.done).length
    return { total, done, active: total - done }
  }, [items])

  const addTodo = () => {
    const result = inputSchema.safeParse(rawInput)
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Invalid input.')
      return
    }

    setItems((current) => [makeTodo(result.data), ...current])
    setRawInput('')
    setError('')
  }

  const onInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter') addTodo()
  }

  const toggleTodo = (id: string) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    )
  }

  const deleteTodo = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const clearDone = () => {
    setItems((current) => current.filter((item) => !item.done))
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">GlideKit Example App</p>
        <h1>{env.VITE_APP_NAME} Todo Workspace</h1>
        <p className="heroText">
          A practical starter demo: React UI, zod validation, local persistence, and optional Rust
          command invocation in Tauri runtime.
        </p>
      </section>

      <section className="surface">
        <header className="surfaceTop">
          <div>
            <p className="runtimeLine">
              Runtime <strong>{runtime}</strong>
            </p>
            <p className="runtimeDetail">{platformInfo}</p>
          </div>
          <p className="apiLine">API: {env.VITE_API_BASE_URL}</p>
        </header>

        <div className="statsGrid" aria-label="Todo stats">
          <article className="statCard">
            <span className="statLabel">Total</span>
            <strong>{stats.total}</strong>
          </article>
          <article className="statCard">
            <span className="statLabel">Active</span>
            <strong>{stats.active}</strong>
          </article>
          <article className="statCard">
            <span className="statLabel">Done</span>
            <strong>{stats.done}</strong>
          </article>
        </div>

        <div className="composer">
          <label htmlFor="todo-input" className="label">
            Add task
          </label>
          <div className="inputRow">
            <input
              id="todo-input"
              value={rawInput}
              onChange={(event) => setRawInput(event.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder="Write your next task"
              maxLength={140}
            />
            <button type="button" className="primaryBtn" onClick={addTodo}>
              Add Task
            </button>
          </div>
          {error ? <p className="errorText">{error}</p> : null}
        </div>

        <div className="toolbar" role="tablist" aria-label="Todo filter controls">
          <div className="filters">
            {(['all', 'active', 'done'] as const).map((name) => (
              <button
                key={name}
                type="button"
                className={filter === name ? 'chip chipActive' : 'chip'}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="secondaryBtn" onClick={clearDone}>
            Clear Done
          </button>
        </div>

        <ul className="list">
          {filteredItems.length === 0 ? (
            <li className="empty">No tasks in this view.</li>
          ) : (
            filteredItems.map((item) => (
              <li key={item.id} className="item">
                <label className="itemMain">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleTodo(item.id)}
                  />
                  <span className={item.done ? 'text textDone' : 'text'}>{item.text}</span>
                </label>
                <button type="button" className="dangerBtn" onClick={() => deleteTodo(item.id)}>
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  )
}

export default App
