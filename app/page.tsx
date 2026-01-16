import Link from "next/link"

export default function HomePage() {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ textAlign: "center" }}>
        <h1 className="auth-title" style={{ marginBottom: "16px" }}>
          SugerTalk
        </h1>
        <p className="auth-subtitle" style={{ marginBottom: "32px" }}>
          Premium Platinum Messenger - Secure & Private
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link href="/login" className="btn-submit" style={{ textDecoration: "none" }}>
            Sign In
          </Link>
          <Link
            href="/register"
            className="btn-submit"
            style={{
              textDecoration: "none",
              background: "var(--glass-bg)",
              border: "var(--glass-border)",
              color: "var(--primary-fg)",
            }}
          >
            Create Account
          </Link>
        </div>

        <p style={{ marginTop: "24px", fontSize: "12px", color: "var(--secondary-fg)" }}>
          Experience the luxury of secure messaging with our platinum glassmorphism design
        </p>
      </div>
    </div>
  )
}
