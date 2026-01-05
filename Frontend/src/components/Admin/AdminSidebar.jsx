import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  ShieldAlert,
  Wallet,
  BarChart3,
  Settings,
  ChevronDown,
  X,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/Logo.webp";

export default function AdminSidebar({ collapsed, mobileOpen, setMobileOpen }) {
  const location = useLocation();
  const [openTasks, setOpenTasks] = useState(
    location.pathname.startsWith("/admin/tasks")
  );

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <>
      {/* ---------------- Mobile Overlay ---------------- */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* ---------------- Sidebar ---------------- */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-white border-r z-50
          transition-transform duration-300 ease-in-out
          ${collapsed ? "lg:w-20" : "lg:w-64"}
          w-64
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          {collapsed ? (
            <span className="font-bold text-xl text-[#53a3ff]">C</span>
          ) : (
            <img src={logo} alt="Cloveo" className="w-32 h-12" />
          )}

          {/* Close (mobile only) */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-3 space-y-1 overflow-y-auto">
          <SidebarItem
            icon={LayoutDashboard}
            label="Dashboard"
            path="/admin/dashboard"
            collapsed={collapsed}
          />

          <SidebarItem
            icon={Users}
            label="Users"
            path="/admin/users"
            collapsed={collapsed}
          />

          {/* Tasks */}
          <div>
            <button
              onClick={() => setOpenTasks(!openTasks)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
                isActive("/admin/tasks")
                  ? "bg-[#53a3ff]/10 text-[#53a3ff]"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <ClipboardList className="w-5 h-5" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">Tasks</span>
                  <ChevronDown
                    className={`w-4 h-4 transition ${
                      openTasks ? "rotate-180" : ""
                    }`}
                  />
                </>
              )}
            </button>

            {!collapsed && openTasks && (
              <div className="ml-10 mt-1 space-y-1">
                <SubItem
                  label="All Tasks"
                  path="/admin/tasks"
                  exact 
                />
                <SubItem label="Sub-Reddits" path="/admin/tasks/subreddit" />
                <SubItem label="Submissions" path="/admin/tasks/submissions" />
                <SubItem label="Voting" path="/admin/tasks/voting" />
                <SubItem label="Payouts" path="/admin/tasks/payouts" />
              </div>
            )}
          </div>

          <SidebarItem
            icon={ShieldAlert}
            label="Moderation"
            path="/admin/moderation"
            collapsed={collapsed}
          />

          <SidebarItem
            icon={Wallet}
            label="Payments"
            path="/admin/payments"
            collapsed={collapsed}
          />

          <SidebarItem
            icon={BarChart3}
            label="Analytics"
            path="/admin/analytics"
            collapsed={collapsed}
          />

          <SidebarItem
            icon={Settings}
            label="Settings"
            path="/admin/settings"
            collapsed={collapsed}
          />
        </nav>
      </aside>
    </>
  );
}

/* ---------------- Sidebar Item ---------------- */

function SidebarItem({ icon: Icon, label, path, collapsed }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
          isActive
            ? "bg-[#53a3ff]/10 text-[#53a3ff]"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
    >
      <Icon className="w-5 h-5" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
}

/* ---------------- Sub Item ---------------- */

function SubItem({ label, path, exact = false }) {
  return (
    <NavLink
      to={path}
      end={exact}
      className={({ isActive }) =>
        `block px-3 py-2 rounded-lg text-sm transition ${
          isActive
            ? "bg-[#53a3ff]/10 text-[#53a3ff]"
            : "text-gray-500 hover:bg-gray-100"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
