import { useMemo, useState } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { env } from './config/env'
import './App.css'

type RuntimeInfo = {
  runtime: 'tauri' | 'web'
  message: string
}

const isTauriRuntime = () => typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window

function App() {
  const [greetTarget, setGreetTarget] = useState('World')
  const [output, setOutput] = useState('')

  const runtimeInfo = useMemo<RuntimeInfo>(() => {
    if (isTauriRuntime()) {
      return { runtime: 'tauri', message: 'Desktop/Mobile shell is active.' }
    }
    return { runtime: 'web', message: 'Running in plain web mode.' }
  }, [])

  const handleGreet = async () => {
    if (!isTauriRuntime()) {
      setOutput('Rust invoke is only available in Tauri runtime.')
      return
    }

    try {
      const response = await invoke<string>('greet', { name: greetTarget })
      setOutput(response)
    } catch (error) {
      setOutput(`Invoke failed: ${String(error)}`)
    }
  }

  return (
    <main className="container">
      <h1>{env.VITE_APP_NAME}</h1>
      <p className="subtitle">{runtimeInfo.message}</p>
      <p className="meta">API base URL: {env.VITE_API_BASE_URL}</p>

      <section className="panel">
        <label htmlFor="greet-input">Rust command demo</label>
        <input
          id="greet-input"
          value={greetTarget}
          onChange={(event) => setGreetTarget(event.target.value)}
        />
        <button onClick={handleGreet}>Invoke greet</button>
        <pre>{output || 'No output yet.'}</pre>
      </section>
    </main>
  )
}

export default App
