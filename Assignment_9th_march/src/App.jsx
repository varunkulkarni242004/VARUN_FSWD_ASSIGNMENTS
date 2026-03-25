import { useState } from "react"

export default function App() {
  const [mood, setMood] = useState("😐")

  const moods = [
    { emoji: "😊", text: "Happy" },
    { emoji: "😢", text: "Sad" },
    { emoji: "😡", text: "Angry" },
    { emoji: "😴", text: "Sleepy" },
    { emoji: "😍", text: "Loved" }
  ]

  return (
    <div className="container">
      <h1>Mood Tracker</h1>
      <div className="mood-display">{mood}</div>
      <div className="buttons">
        {moods.map((m, i) => (
          <button key={i} onClick={() => setMood(m.emoji)}>
            {m.text}
          </button>
        ))}
      </div>
    </div>
  )
}