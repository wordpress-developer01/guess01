import { useState } from 'react'
import './App.css'

function generateNumber() {
  return Math.floor(Math.random() * 10) + 1
}

function App() {
  const [secret, setSecret] = useState(generateNumber())
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('Take a guess (1–10)')

  const check = () => {
    const num = Number(guess)

    if (!Number.isFinite(num) || num < 1 || num > 10) {
      setMessage('Enter a number from 1 to 10')
      return
    }

    if (num === secret) {
      setMessage('🎉 Successful!')
    } else if (num > secret) {
      setMessage('Too high')
    } else {
      setMessage('Too low')
    }
  }

  const restart = () => {
    setSecret(generateNumber())
    setGuess('')
    setMessage('New number generated! (1–10)')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Guess the number</h1>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        className="border p-2 rounded"
        placeholder="1..10"
        min={1}
        max={10}
      />

      <button
        onClick={check}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Check
      </button>

      <p className="text-lg">{message}</p>

      <button
        onClick={restart}
        className="px-4 py-2 bg-gray-500 text-white rounded"
      >
        New game
      </button>
    </div>
  )
}

export default App
