"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Group {
  _id: string
  name: string
  avatar: string
  members: any[]
  createdAt: string
}

export default function GroupsPage() {
  const router = useRouter()
  const [groups, setGroups] = useState<Group[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newGroupName, setNewGroupName] = useState("")

  useEffect(() => {
    fetchGroups()
  }, [])

  const fetchGroups = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/groups", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setGroups(data)
      }
    } catch (error) {
      console.log("[v0] Error fetching groups:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newGroupName.trim()) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/groups/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newGroupName }),
      })

      if (response.ok) {
        const group = await response.json()
        setGroups([...groups, group])
        setNewGroupName("")
        setShowCreateForm(false)
      }
    } catch (error) {
      console.log("[v0] Error creating group:", error)
    }
  }

  return (
    <div className="groups-page">
      <div className="page-header">
        <Link href="/dashboard" className="btn-back">
          <i className="fas fa-arrow-left"></i> Back
        </Link>
        <h1>Groups</h1>
        <button onClick={() => setShowCreateForm(!showCreateForm)} className="btn-create">
          <i className="fas fa-plus"></i> New Group
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreateGroup} className="create-group-form">
          <input
            type="text"
            placeholder="Group name..."
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
            required
          />
          <button type="submit" className="btn-submit">
            Create
          </button>
          <button type="button" onClick={() => setShowCreateForm(false)} className="btn-cancel">
            Cancel
          </button>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading groups...</div>
      ) : groups.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-users"></i>
          <p>No groups yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="groups-grid">
          {groups.map((group) => (
            <Link key={group._id} href={`/groups/${group._id}`} className="group-card">
              <img src={group.avatar || "/placeholder.svg"} alt={group.name} />
              <div className="group-info">
                <h3>{group.name}</h3>
                <p>{group.members.length} members</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
