"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.refresh();
      } else {
        setError("Incorrect password. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <html lang="en">
      <body style={{ fontFamily: "var(--font-geist-sans, system-ui)", background: "#fffbfe", margin: 0 }}>
        <div className="min-h-screen flex items-center justify-center px-4" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <div style={{
            background: "#fff",
            border: "1px solid #c0c6d9",
            borderRadius: "12px",
            padding: "2rem",
            width: "100%",
            maxWidth: "360px",
            boxShadow: "0px 1px 2px rgba(0,0,0,0.3), 0px 2px 6px 2px rgba(0,0,0,0.15)"
          }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.5rem" }}>
              <div style={{
                width: "32px", height: "32px",
                background: "#e94560",
                borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="2" width="5" height="5" rx="1.5" fill="white" />
                  <rect x="9" y="2" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="2" y="9" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="9" y="9" width="5" height="5" rx="1.5" fill="white" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "14px", color: "#1c1b1f" }}>Brand Studio</div>
                <div style={{ fontSize: "12px", color: "#49454f" }}>Admin Panel</div>
              </div>
            </div>

            <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#1c1b1f", marginBottom: "0.25rem" }}>
              Sign in
            </h1>
            <p style={{ fontSize: "14px", color: "#49454f", marginBottom: "1.5rem" }}>
              Enter your admin password to continue.
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 500, color: "#1c1b1f", marginBottom: "6px" }}>
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid #c0c6d9",
                    borderRadius: "12px",
                    fontSize: "14px",
                    color: "#1c1b1f",
                    background: "#fff",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {error && (
                <div style={{
                  background: "#fef2f4",
                  border: "1px solid #f4a9b8",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  fontSize: "13px",
                  color: "#b21d38",
                  marginBottom: "1rem"
                }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !password}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#000",
                  color: "#fff",
                  border: "none",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: loading || !password ? "not-allowed" : "pointer",
                  opacity: loading || !password ? 0.5 : 1,
                  transition: "opacity 0.15s",
                }}
              >
                {loading ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      </body>
    </html>
  );
}
