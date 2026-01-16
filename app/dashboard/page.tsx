"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import ChatWindow from "@/components/ChatWindow"
import ContactsList from "@/components/ContactsList"

interface User {
  _id: string
  username: string
  avatar: string
  email: string
}

interface Message {
  _id: string
  senderId: string
  receiverId: string
  text: string
  isEdited: boolean
  createdAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [contacts, setContacts] = useState<User[]>([])
  const [selectedContact, setSelectedContact] = useState<User | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        localStorage.removeItem("token")
        router.push("/login")
        return
      }

      const user = await response.json()
      setCurrentUser(user)
      await fetchContacts()
    } catch (error) {
      console.log("[v0] Error fetching user data:", error)
      localStorage.removeItem("token")
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/contacts", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setContacts(data)
      }
    } catch (error) {
      console.log("[v0] Error fetching contacts:", error)
    }
  }

  const handleSelectContact = async (contact: User) => {
    setSelectedContact(contact)
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/messages/${contact._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setMessages(data)
      }
    } catch (error) {
      console.log("[v0] Error fetching messages:", error)
    }
  }

  const handleSendMessage = async (text: string) => {
    if (!selectedContact || !currentUser) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/messages/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          receiverId: selectedContact._id,
          text,
        }),
      })

      if (response.ok) {
        const newMessage = await response.json()
        setMessages([...messages, newMessage])
      }
    } catch (error) {
      console.log("[v0] Error sending message:", error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    router.push("/login")
  }

  if (loading) {
    return <div className="dashboard-loading">Loading SugerTalk...</div>
  }

  const filteredContacts = contacts.filter((contact) =>
    contact.username.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="app-title">SugerTalk</h1>
          <span className="platinum-badge">PLATINUM</span>
        </div>

        <div className="user-profile">
          <img src={currentUser?.avatar || "/placeholder.svg"} alt={currentUser?.username} className="avatar-lg" />
          <div className="user-info">
            <p className="username">@{currentUser?.username}</p>
            <p className="email">{currentUser?.email}</p>
          </div>
        </div>

        <div className="sidebar-actions">
          <Link href="/groups" className="btn-sidebar">
            <i className="fas fa-users"></i> Groups
          </Link>
          <Link href="/status" className="btn-sidebar">
            <i className="fas fa-image"></i> Status
          </Link>
          {currentUser?.isAdmin && (
            <Link href="/admin" className="btn-sidebar admin-btn">
              <i className="fas fa-crown"></i> Admin Panel
            </Link>
          )}
          <button onClick={handleLogout} className="btn-sidebar logout-btn">
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <div className="contacts-panel">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <ContactsList
            contacts={filteredContacts}
            selectedContact={selectedContact}
            onSelectContact={handleSelectContact}
          />
        </div>

        {selectedContact ? (
          <ChatWindow
            contact={selectedContact}
            messages={messages}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="empty-state">
            <i className="fas fa-comments"></i>
            <p>Select a contact to start messaging</p>
          </div>
        )}
      </main>
    </div>
  )
}
