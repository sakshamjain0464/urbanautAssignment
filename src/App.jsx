import React, { useState } from 'react'
import './App.css'

function App () {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')

  const sendMessage = () => {
    if (!input.trim()) return

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user'
    }

    const aiMessage = {
      id: Date.now() + 1,
      text: 'AI REPLY',
      sender: 'ai'
    }

    setMessages(prev => [...prev, userMessage, aiMessage])
    setInput('')
  }

  return (
    <div className='container'>
      <div className='chat'>
        {messages.map(item => (
          <div
            key={item.id}
            className={item.sender === 'user' ? 'message user' : 'message ai'}
          >
            {item.text}
          </div>
        ))}
      </div>

      <div className='inputBox'>
        <input
          type='text'
          value={input}
          placeholder='Message Here AI will Reply'
          onChange={e => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}

export default App
