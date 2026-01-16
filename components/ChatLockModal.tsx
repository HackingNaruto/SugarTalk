"use client"

import type React from "react"

import { useState } from "react"

interface Props {
  isOpen: boolean
  onClose: () => void
  onLock: (pin: string) => void
}

export default function ChatLockModal({ isOpen, onClose, onLock }: Props) {
  const [pin, setPin] = useState("")
  const [confirmPin, setConfirmPin] = useState("")
  const [error, setError] = useState("")

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!pin || !/^\d{4}$/.test(pin)) {
      setError("PIN must be 4 digits")
      return
    }

    if (pin !== confirmPin) {
      setError("PINs do not match")
      return
    }

    onLock(pin)
    setPin("")
    setConfirmPin("")
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Set Chat Lock PIN</h2>
          <button onClick={onClose} className="btn-close">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label>Enter 4-Digit PIN</label>
            <input
              type="password"
              placeholder="0000"
              value={pin}
              onChange={(e) => setPin(e.target.value.slice(0, 4))}
              maxLength={4}
            />
          </div>

          <div className="form-group">
            <label>Confirm PIN</label>
            <input
              type="password"
              placeholder="0000"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value.slice(0, 4))}
              maxLength={4}
            />
          </div>

          <button type="submit" className="btn-submit">
            Lock Chat
          </button>
        </form>
      </div>
    </div>
  )
}
