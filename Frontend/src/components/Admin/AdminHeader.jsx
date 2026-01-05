import { Menu, Bell, ChevronDown, User, LogOut } from "lucide-react";
import { Dropdown, Badge, Divider } from "antd";
import { useNavigate } from "react-router-dom";

export default function AdminHeader({
  collapsed,
  setCollapsed,
  setMobileOpen,
}) {
  const navigate = useNavigate();

  /* ---------------- Notifications ---------------- */
  const notifications = (
    <div className="w-72">
      <p className="px-4 py-2 font-semibold text-sm">Notifications</p>
      <Divider className="my-1" />
      <div className="max-h-60 overflow-y-auto">
        <NotificationItem
          title="New task submitted"
          time="2 mins ago"
        />
        <NotificationItem
          title="User flagged for review"
          time="1 hour ago"
        />
      </div>
      <Divider className="my-1" />
      <button className="w-full py-2 text-sm text-blue-500 hover:bg-gray-50">
        View all
      </button>
    </div>
  );

  /* ---------------- Profile Dropdown ---------------- */
  const profileMenu = {
    items: [
      {
        key: "profile",
        label: (
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            My Profile
          </div>
        ),
      },
      {
        type: "divider",
      },
      {
        key: "logout",
        label: (
          <div className="flex items-center gap-2 text-red-500">
            <LogOut className="w-4 h-4" />
            Logout
          </div>
        ),
        onClick: () => {
          // Optional: clear auth
          // localStorage.removeItem("token");
          navigate("/");
        },
      },
    ],
  };

  return (
    <header
      className={`
        fixed top-0 right-0 z-40
        h-16 bg-white border-b
        flex items-center justify-between
        px-4 sm:px-6
        w-full transition-all duration-300
        ${
          collapsed
            ? "lg:left-20 lg:w-[calc(100%-5rem)]"
            : "lg:left-64 lg:w-[calc(100%-16rem)]"
        }
      `}
    >
      {/* ---------------- LEFT ---------------- */}
      <div className="flex items-center gap-3">
        {/* Desktop collapse */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile open */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="hidden sm:block font-semibold text-gray-800">
          Admin Panel
        </h1>
      </div>

      {/* ---------------- RIGHT ---------------- */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Dropdown
          dropdownRender={() => notifications}
          trigger={["hover"]}
          placement="bottomRight"
        >
          <button className="relative p-2 rounded-full hover:bg-gray-100">
            <Badge dot>
              <Bell className="w-5 h-5 text-gray-600" />
            </Badge>
          </button>
        </Dropdown>

        {/* Profile */}
        <Dropdown menu={profileMenu} trigger={["click"]}>
          <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-2 py-1 rounded-full">
            <img
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt="admin"
              className="w-8 h-8 rounded-full"
            />
            <span className="hidden sm:block font-medium text-sm">
              Admin
            </span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </Dropdown>
      </div>
    </header>
  );
}

/* ---------------- Notification Item ---------------- */

function NotificationItem({ title, time }) {
  return (
    <div className="px-4 py-2 hover:bg-gray-50 cursor-pointer">
      <p className="text-sm font-medium text-gray-800">{title}</p>
      <p className="text-xs text-gray-400">{time}</p>
    </div>
  );
}
