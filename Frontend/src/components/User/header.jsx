import React from "react";
import { Search, Bell, User, LogOut } from "lucide-react";
import { Dropdown, Badge, Avatar, Divider } from "antd";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/Logo.webp";

export default function Header({
  userName = "Paityn Calzo",
  userRole = "User",
  taskContext = null,
}) {
  const navigate = useNavigate();

  /* ---------------- Notifications ---------------- */

  const notifications = [
    {
      title: "Task Approved",
      desc: "Your Reddit post was approved",
      time: "2m ago",
    },
    {
      title: "Earnings Updated",
      desc: "+$2.50 added to your balance",
      time: "1h ago",
    },
    {
      title: "New Task Available",
      desc: "A new voting task is live",
      time: "3h ago",
    },
  ];

  const notificationMenu = (
    <div className="w-80 bg-white rounded-xl shadow-lg ring-1 ring-gray-200 p-3">
      <h4 className="font-semibold text-gray-900 px-2 mb-2">
        Notifications
      </h4>

      <div className="space-y-1 max-h-72 overflow-auto">
        {notifications.map((n, i) => (
          <div
            key={i}
            className="px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <p className="text-sm font-medium text-gray-800">{n.title}</p>
            <p className="text-xs text-gray-500">{n.desc}</p>
            <p className="text-[11px] text-gray-400 mt-1">{n.time}</p>
          </div>
        ))}
      </div>

      <Divider className="my-2" />

      <button
        onClick={() => navigate("/user/notifications")}
        className="w-full text-center text-sm font-medium text-[#53a3ff] hover:underline"
      >
        View all notifications
      </button>
    </div>
  );

  /* ---------------- Profile Menu ---------------- */

  const profileMenu = (
    <div className="w-44 bg-white rounded-xl shadow-lg ring-1 ring-gray-200 p-2">
      <button
        onClick={() => navigate("/user/profile")}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700"
      >
        <User className="w-4 h-4" />
        Profile
      </button>

      <Divider className="my-1" />

      <button
        onClick={() => {
          // logout logic here
          navigate("/login");
        }}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-50 text-sm text-red-600"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </div>
  );

  return (
    <header
      className="
        bg-white rounded-3xl
        mx-3 sm:mx-6
        mt-4 sm:mt-6
        mb-6 sm:mb-8
        ring-1 ring-gray-200
        shadow-[0_2px_10px_rgba(0,0,0,0.04)]
      "
    >
      <div className="px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center cursor-pointer">
          <img src={logo} alt="Cloveo Logo" className="h-8 sm:h-10" />
        </div>

        {/* CENTER */}
        <nav className="hidden md:flex items-center gap-6">
          {[
            ["Dashboard", "/user/dashboard"],
            ["Tasks", "/user/tasks"],
            ["History", "/user/history"],
            ["Earnings", "/user/earning"],
            ["Profile", "/user/profile"],
          ].map(([label, path]) => (
            <Link
              key={path}
              to={path}
              className="text-sm font-medium text-gray-700 hover:text-black transition"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* RIGHT */}
        <div className="flex items-center gap-3 sm:gap-4">
          {taskContext && (
            <div className="hidden lg:flex px-3 py-1 rounded-full bg-gray-50 text-xs text-gray-700">
              {taskContext}
            </div>
          )}

          {/* Search */}
          <button className="p-2 hover:bg-gray-50 rounded-full transition">
            <Search className="w-5 h-5 text-gray-500" />
          </button>

          {/* Notifications */}
          <Dropdown
            dropdownRender={() => notificationMenu}
            trigger={["hover"]}
            placement="bottomRight"
            arrow
          >
            {/* SINGLE CHILD FIX */}
            <span className="inline-block">
              <button className="relative p-2 hover:bg-gray-50 rounded-full transition">
                <Badge count={notifications.length} size="small">
                  <Bell className="w-5 h-5 text-gray-600" />
                </Badge>
              </button>
            </span>
          </Dropdown>

          {/* Profile */}
          <Dropdown
            dropdownRender={() => profileMenu}
            trigger={["click"]}
            placement="bottomRight"
            arrow
          >
            {/* SINGLE CHILD FIX */}
            <span className="inline-block">
              <div className="flex items-center gap-2 sm:gap-3 bg-gray-50 rounded-full pr-3 sm:pr-4 pl-1 py-1 cursor-pointer">
                <Avatar
                  size={44}
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                />
                <div className="hidden sm:block">
                  <p className="font-semibold text-gray-900 text-sm">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500">{userRole}</p>
                </div>
              </div>
            </span>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
