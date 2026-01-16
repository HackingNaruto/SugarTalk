"use client"

import { useState, useRef, useEffect } from "react"

interface User {
  _id: string
  username: string
  avatar: string
}

interface Message {
  _id: string
  senderId: string
  text: string
  isEdited: boolean
  createdAt: string
}

interface Props {
  contact: User
  messages: Message[]
  currentUser: User | null
  onSendMessage: (text: string) => void
}

export default function ChatWindow({ contact, messages, currentUser, onSendMessage }: Props) {
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input)
      setInput("")
    }
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-contact">
          <img src={contact.avatar || "/placeholder.svg"} alt={contact.username} className="avatar-md" />
          <div>
            <h2>@{contact.username}</h2>
            <p className="status-indicator">Active now</p>
          </div>
        </div>
        <button className="btn-options" title="More options">
          <i className="fas fa-ellipsis-v"></i>
        </button>
      </div>

      <div className="messages-container">
        {messages.map((msg) => (
          <div key={msg._id} className={`message ${msg.senderId === currentUser?._id ? "sent" : "received"}`}>
            <div className="message-content">
              <p>{msg.text}</p>
              {msg.isEdited && <span className="edited-label">Edited</span>}
            </div>
            <span className="message-time">{new Date(msg.createdAt).toLocaleTimeString()}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          className="message-input"
        />
        <button onClick={handleSend} className="btn-send">
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  )
}
