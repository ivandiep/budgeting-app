
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Connecting...')

  useEffect(() => {
    fetch('/api/hello')
      .then(response => {
        if (!response.ok) {
          throw new Error('API request failed')
        }
        return response.text()
      })
      .then(data => setMessage(data))
      .catch(() => setMessage('Could not connect to backend'))
  }, [])

  return (
    <main>
      <h1>Budgeting App</h1>
      <p>Backend status: {message}</p>
    </main>
  )
}

export default App

