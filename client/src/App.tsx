import { useEffect, useState } from 'react'

type HealthStatus = 'loading' | 'ok' | 'error'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'

function App() {
  const [status, setStatus] = useState<HealthStatus>('loading')
  const [info, setInfo] = useState('')

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data) => {
        setStatus('ok')
        setInfo(`${data.service} — ${data.timestamp}`)
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>App Reservas</h1>
      <p>
        API health: <strong>{status}</strong>
      </p>
      {info && <p>{info}</p>}
    </main>
  )
}

export default App
