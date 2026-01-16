"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface User {
  _id: string
  username: string
  email: string
  createdAt: string
  isAdmin: boolean
}

interface Message {
  _id: string
  text: string
  senderId: string
  createdAt: string
}

export default function AdminPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser1, setSelectedUser1] = useState<User | null>(null)
  const [selectedUser2, setSelectedUser2] = useState<User | null>(null)
  const [snoopMessages, setSnoopMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"overview" | "snoop" | "manage">("overview")

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setUsers(data)
      }
    } catch (error) {
      console.log("[v0] Error fetching users:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSnoopConversation = async () => {
    if (!selectedUser1 || !selectedUser2) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/admin/snoop?user1=${selectedUser1._id}&user2=${selectedUser2._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setSnoopMessages(data)
      }
    } catch (error) {
      console.log("[v0] Error snooping conversation:", error)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to permanently delete this user?")) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        setUsers(users.filter((u) => u._id !== userId))
      }
    } catch (error) {
      console.log("[v0] Error deleting user:", error)
    }
  }

  const handleMasterReset = async (userId: string) => {
    if (!confirm('Reset this user password to "12345"?')) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/admin/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId }),
      })

      if (response.ok) {
        alert("Password reset to 12345")
      }
    } catch (error) {
      console.log("[v0] Error resetting password:", error)
    }
  }

  if (loading) return <div className="loading">Loading admin panel...</div>

  return (
    <div className="admin-page">
      <div className="page-header">
        <Link href="/dashboard" className="btn-back">
          <i className="fas fa-arrow-left"></i> Back
        </Link>
        <h1>
          <i className="fas fa-crown"></i> Admin Dashboard
        </h1>
      </div>

      <div className="admin-tabs">
        <button className={`tab ${activeTab === "overview" ? "active" : ""}`} onClick={() => setActiveTab("overview")}>
          Overview
        </button>
        <button className={`tab ${activeTab === "snoop" ? "active" : ""}`} onClick={() => setActiveTab("snoop")}>
          Snoop Mode
        </button>
        <button className={`tab ${activeTab === "manage" ? "active" : ""}`} onClick={() => setActiveTab("manage")}>
          Manage Users
        </button>
      </div>

      {activeTab === "overview" && (
        <div className="admin-section overview">
          <h2>System Overview</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <i className="fas fa-users"></i>
              <h3>Total Users</h3>
              <p className="stat-number">{users.length}</p>
            </div>
            <div className="stat-card">
              <i className="fas fa-comments"></i>
              <h3>Messages</h3>
              <p className="stat-number">Loading...</p>
            </div>
            <div className="stat-card">
              <i className="fas fa-fire"></i>
              <h3>Active Chats</h3>
              <p className="stat-number">Loading...</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "snoop" && (
        <div className="admin-section snoop">
          <h2>Snoop Mode - Read Conversations</h2>
          <div className="snoop-form">
            <div className="select-group">
              <label>User 1:</label>
              <select onChange={(e) => setSelectedUser1(users.find((u) => u._id === e.target.value) || null)}>
                <option value="">Select user...</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    @{user.username}
                  </option>
                ))}
              </select>
            </div>

            <div className="select-group">
              <label>User 2:</label>
              <select onChange={(e) => setSelectedUser2(users.find((u) => u._id === e.target.value) || null)}>
                <option value="">Select user...</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    @{user.username}
                  </option>
                ))}
              </select>
            </div>

            <button onClick={handleSnoopConversation} className="btn-submit">
              View Conversation
            </button>
          </div>

          {snoopMessages.length > 0 && (
            <div className="snoop-messages">
              <h3>Conversation History</h3>
              {snoopMessages.map((msg) => (
                <div key={msg._id} className="snoop-message">
                  <p>{msg.text}</p>
                  <small>{new Date(msg.createdAt).toLocaleString()}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "manage" && (
        <div className="admin-section manage">
          <h2>Manage Users</h2>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>@{user.username}</td>
                    <td>{user.email}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        onClick={() => handleMasterReset(user._id)}
                        className="btn-small btn-reset"
                        title="Reset password"
                      >
                        <i className="fas fa-key"></i>
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="btn-small btn-delete"
                        title="Delete user"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
