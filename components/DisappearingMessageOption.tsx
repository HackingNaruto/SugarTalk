"use client"

import { useState } from "react"

interface Props {
  onSelect: (expireTime: number | null) => void
}

export default function DisappearingMessageOption({ onSelect }: Props) {
  const [showOptions, setShowOptions] = useState(false)

  const options = [
    { label: "Never", value: null },
    { label: "24 Hours", value: 86400000 },
    { label: "7 Days", value: 604800000 },
    { label: "90 Days", value: 7776000000 },
  ]

  return (
    <div className="disappearing-option">
      <button className="btn-icon" onClick={() => setShowOptions(!showOptions)} title="Disappearing message">
        <i className="fas fa-hourglass-end"></i>
      </button>

      {showOptions && (
        <div className="disappearing-menu">
          {options.map((option) => (
            <button
              key={option.label}
              onClick={() => {
                onSelect(option.value)
                setShowOptions(false)
              }}
              className="disappearing-item"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
