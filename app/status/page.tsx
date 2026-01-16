"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function StatusPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target?.result as string)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleUploadStatus = async () => {
    if (!file) return

    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const token = localStorage.getItem("token")
      const response = await fetch("/api/status/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      if (response.ok) {
        setFile(null)
        setPreview(null)
        // Status uploaded successfully
      }
    } catch (error) {
      console.log("[v0] Error uploading status:", error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="status-page">
      <div className="page-header">
        <Link href="/dashboard" className="btn-back">
          <i className="fas fa-arrow-left"></i> Back
        </Link>
        <h1>24h Status</h1>
      </div>

      <div className="status-container">
        <div className="upload-section">
          <h2>Upload New Status</h2>
          <p className="status-info">Your status will disappear after 24 hours</p>

          <div className="upload-area">
            {preview ? (
              <img src={preview || "/placeholder.svg"} alt="Preview" className="preview-image" />
            ) : (
              <>
                <i className="fas fa-image"></i>
                <p>Click to upload or drag and drop</p>
              </>
            )}
            <input type="file" accept="image/*" onChange={handleFileChange} className="file-input" />
          </div>

          {file && (
            <button onClick={handleUploadStatus} className="btn-submit" disabled={uploading}>
              {uploading ? "Uploading..." : "Post Status"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
