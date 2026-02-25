import { useState } from 'react'
import './App.css'

function App() {
  const [inputMessage, setInputMessage] = useState('')
  const [messages, setMessages] = useState([])

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return
    
    const newMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user'
    }
    
    setMessages([...messages, newMessage])
    setInputMessage('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>Chat Bot</h1>
      </div>
      
      <div className="messages-container">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="input-container">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  )
}

export default App
