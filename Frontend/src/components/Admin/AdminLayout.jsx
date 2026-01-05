import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

/* ---------------- Layout Constants ---------------- */

const SIDEBAR_EXPANDED = 256; // 64 * 4 (w-64)
const SIDEBAR_COLLAPSED = 80; // 20 * 4 (w-20)
const HEADER_HEIGHT = 88; // 64 header + 24 spacing

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    window.innerWidth >= 1024
  );

  /* ---------------- Handle Screen Resize ---------------- */
  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const sidebarWidth = collapsed
    ? SIDEBAR_COLLAPSED
    : SIDEBAR_EXPANDED;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ---------------- Mobile Overlay ---------------- */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ---------------- Fixed Sidebar ---------------- */}
      <AdminSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* ---------------- Main Content Wrapper ---------------- */}
      <div
        className="flex flex-col min-h-screen transition-all duration-300"
        style={{
          marginLeft: isDesktop ? sidebarWidth : 0,
        }}
      >
        {/* ---------------- Fixed Header ---------------- */}
        <AdminHeader
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setMobileOpen={setMobileOpen}
        />

        {/* ---------------- Page Content ---------------- */}
        <main
          className="flex-1 px-4 md:px-6 py-6"
          style={{ paddingTop: HEADER_HEIGHT }}
        >
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
