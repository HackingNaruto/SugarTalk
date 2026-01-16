"use client"

import type React from "react"

import { useState } from "react"

interface Props {
  messageId: string
  isOwner: boolean
  onEdit: (messageId: string, newText: string) => void
  onDelete: (messageId: string) => void
}

export default function MessageActions({ messageId, isOwner, onEdit, onDelete }: Props) {
  const [showMenu, setShowMenu] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [editText, setEditText] = useState("")

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editText.trim()) {
      onEdit(messageId, editText)
      setShowEditForm(false)
    }
  }

  if (!isOwner) return null

  return (
    <div className="message-actions">
      <button className="btn-menu" onClick={() => setShowMenu(!showMenu)}>
        <i className="fas fa-chevron-down"></i>
      </button>

      {showMenu && (
        <div className="actions-menu">
          <button onClick={() => setShowEditForm(true)} className="action-item edit">
            <i className="fas fa-edit"></i> Edit
          </button>
          <button onClick={() => onDelete(messageId)} className="action-item delete">
            <i className="fas fa-trash"></i> Delete
          </button>
        </div>
      )}

      {showEditForm && (
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            placeholder="Edit message..."
            autoFocus
          />
          <button type="submit" className="btn-small">
            <i className="fas fa-check"></i>
          </button>
          <button type="button" onClick={() => setShowEditForm(false)} className="btn-small cancel">
            <i className="fas fa-times"></i>
          </button>
        </form>
      )}
    </div>
  )
}
