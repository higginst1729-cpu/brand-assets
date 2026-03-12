import { cookies } from "next/headers";
import Link from "next/link";
import AdminSignOutButton from "./AdminSignOutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const isAuth = cookieStore.get("admin-auth")?.value === "1";

  // If not authenticated, render children without the shell.
  // Middleware already redirects to /admin/login; this handles the
  // login page itself (which is a child of this layout) without a sidebar.
  if (!isAuth) {
    return <>{children}</>;
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Inter, system-ui, sans-serif",
        background: "#f8f8f6",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "220px",
          flexShrink: 0,
          background: "#ffffff",
          borderRight: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 20,
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "20px 20px 16px",
            borderBottom: "1px solid #f3f4f6",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                background: "#e94560",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2" width="5" height="5" rx="1.5" fill="white" />
                <rect x="9" y="2" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
                <rect x="2" y="9" width="5" height="5" rx="1.5" fill="white" opacity="0.6" />
                <rect x="9" y="9" width="5" height="5" rx="1.5" fill="white" />
              </svg>
            </div>
            <div>
              <div
                style={{ fontWeight: 700, fontSize: "13px", color: "#111827", lineHeight: 1.2 }}
              >
                Brand Studio
              </div>
              <div style={{ fontSize: "11px", color: "#9ca3af", lineHeight: 1.2 }}>Admin</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 12px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <SidebarLink href="/admin" label="Dashboard" icon={<DashboardIcon />} />
            <SidebarLink href="/admin/assets" label="Assets" icon={<AssetsIcon />} />
            <SidebarLink href="/admin/upload" label="Upload" icon={<UploadIcon />} />
          </div>
        </nav>

        {/* Sign out */}
        <div style={{ padding: "16px 12px", borderTop: "1px solid #f3f4f6" }}>
          <AdminSignOutButton />
        </div>
      </aside>

      {/* Main content area */}
      <main
        style={{
          flex: 1,
          marginLeft: "220px",
          minHeight: "100vh",
          background: "#f8f8f6",
        }}
      >
        {children}
      </main>
    </div>
  );
}

function SidebarLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "8px 10px",
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: 500,
        color: "#374151",
        textDecoration: "none",
      }}
    >
      <span style={{ color: "#9ca3af", display: "flex", alignItems: "center" }}>{icon}</span>
      {label}
    </Link>
  );
}

function DashboardIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.5" />
      <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.5" />
      <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.5" />
      <rect x="9" y="9" width="5.5" height="5.5" rx="1.5" />
    </svg>
  );
}

function AssetsIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 12.5l3.5-3.5 2.5 2.5 3-4 3 5H2z" />
      <circle cx="11.5" cy="4.5" r="1.5" />
      <rect x="1.5" y="1.5" width="13" height="13" rx="2" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M8 10V3M8 3L5.5 5.5M8 3l2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2" strokeLinecap="round" />
    </svg>
  );
}
