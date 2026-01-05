import { useState } from "react";
import { Mail, Lock, Bell, ArrowUpRight, Headphones } from "lucide-react";
import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaTelegram,
} from "react-icons/fa6";
import { Modal, Input, Button, Switch, Divider } from "antd";
import paypal from "../../assets/paypal.png";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const [emailModal, setEmailModal] = useState(false);
  const [passwordModal, setPasswordModal] = useState(false);
  const [notificationModal, setNotificationModal] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 sm:space-y-10">
      {/* Page Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          Your Profile
        </h1>
        <p className="text-sm text-gray-500">
          Manage your information, track earnings, and view your progress.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-[#53a3ff] flex items-center justify-center">
              <div className="w-[88px] h-[88px] rounded-full bg-white flex items-center justify-center">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="profile"
                  className="w-[80px] h-[80px] rounded-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  John Doe
                </h2>
                <p className="text-sm text-gray-500">Johndoe@email.com</p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Member Since</p>
                <p className="text-sm font-semibold text-gray-800">
                  January 2025
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Reddit Profile</p>
                <a
                  href="#"
                  className="text-sm font-semibold text-[#53a3ff] hover:underline break-all"
                >
                  reddit.com/u/johndoe
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-start sm:justify-center lg:justify-end gap-4">
            <FaYoutube className="w-5 h-5 text-[#FF0000]" />
            <FaFacebookF className="w-5 h-5 text-[#1877F2]" />
            <FaInstagram className="w-5 h-5 text-[#E4405F]" />
            <FaXTwitter className="w-5 h-5 text-black" />
            <FaLinkedinIn className="w-5 h-5 text-[#0A66C2]" />
            <FaTelegram className="w-5 h-5 text-[#229ED9]" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-8">
          <StatCard label="Total Earned" value="$240.50" />
          <StatCard active label="Tasks Completed" value="180" />
          <StatCard label="Moderation Actions" value="320" />
          <StatCard label="Pending Balance" value="$15.00" />
          <StatCard label="Withdrawn" value="$225.50" />
        </div>

        <div className="mt-6">
          <button className="w-full sm:max-w-md mx-auto block py-3 rounded-full bg-[#53a3ff] text-white font-semibold hover:shadow-lg hover:shadow-[#53a3ff]/40 transition">
            Withdraw Balance
          </button>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Settings</h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <SettingItem
            icon={Mail}
            label="Change Email"
            onClick={() => setEmailModal(true)}
          />
          <SettingItem
            icon={Lock}
            label="Change Password"
            onClick={() => setPasswordModal(true)}
          />
          <SettingItem
            icon={Bell}
            label="Manage Notifications"
            onClick={() => setNotificationModal(true)}
          />
          <SettingItem icon={paypal} label="Update PayPal" />
        </div>
      </div>

      {/* Help */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 text-center max-w-md mx-auto">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#53a3ff]/15 flex items-center justify-center mb-4">
          <Headphones className="w-6 h-6 text-[#53a3ff]" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-1">Need help?</h3>
        <p className="text-sm text-gray-500 mb-4">
          Contact our support team anytime.
        </p>
        <Link to="/user/support">
          <button className="px-8 py-3 rounded-full bg-[#53a3ff] text-white font-semibold hover:shadow-lg hover:shadow-[#53a3ff]/40 transition">
            Contact Support
          </button>
        </Link>
      </div>

      {/* ================= MODALS ================= */}

      {/* Change Email */}
      <Modal
        open={emailModal}
        onCancel={() => setEmailModal(false)}
        footer={null}
        centered
        width={420}
      >
        <ModalHeader
          icon={<Mail />}
          title="Change Email"
          desc="A verification link will be sent to your new email."
        />
        <div className="space-y-4 mt-6">
          <Input placeholder="Current email" />
          <Input placeholder="New email address" />
          <Button type="primary" block size="large">
            Update Email
          </Button>
        </div>
      </Modal>

      {/* Change Password */}
      <Modal
        open={passwordModal}
        onCancel={() => setPasswordModal(false)}
        footer={null}
        centered
        width={420}
      >
        <ModalHeader
          icon={<Lock />}
          title="Change Password"
          desc="Choose a strong password to keep your account secure."
        />
        <div className="space-y-4 mt-6">
          <Input.Password placeholder="Current password" />
          <Input.Password placeholder="New password" />
          <Input.Password placeholder="Confirm new password" />
          <Button type="primary" block size="large">
            Update Password
          </Button>
        </div>
      </Modal>

      {/* Notifications */}
      <Modal
        open={notificationModal}
        onCancel={() => setNotificationModal(false)}
        footer={null}
        centered
        width={480}
      >
        <ModalHeader
          icon={<Bell />}
          title="Notification Preferences"
          desc="Control how and when we notify you."
        />
        <div className="space-y-4 mt-6">
          <NotificationRow label="Task approved" />
          <NotificationRow label="Task rejected" />
          <NotificationRow label="New tasks available" />
          <NotificationRow label="Earnings updated" />
          <NotificationRow label="Warnings & suspensions" />
          <Divider />
          <Button type="primary" block size="large">
            Save Preferences
          </Button>
        </div>
      </Modal>
    </div>
  );
}

/* ---------- HELPERS ---------- */

function ModalHeader({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-full bg-[#53a3ff]/15 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">{desc}</p>
      </div>
    </div>
  );
}

function StatCard({ label, value, active }) {
  return (
    <div
      className={`rounded-xl border p-4 text-center ${
        active
          ? "bg-[#53a3ff] text-white border-[#53a3ff]"
          : "bg-white border-gray-200"
      }`}
    >
      <p className="text-lg sm:text-xl font-bold">{value}</p>
      <p
        className={`text-xs mt-1 ${active ? "text-white/80" : "text-gray-500"}`}
      >
        {label}
      </p>
    </div>
  );
}

function SettingItem({ icon: Icon, label, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:bg-gray-50 cursor-pointer"
    >
      <div className="flex items-center gap-3">
        {label !== "Update PayPal" ? (
          <Icon className="w-5 h-5 text-[#53a3ff]" />
        ) : (
          <img src={paypal} alt="PayPal" className="w-4 h-4" />
        )}
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
      <ArrowUpRight className="w-4 h-4 text-gray-400" />
    </div>
  );
}

function NotificationRow({ label }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-700">{label}</span>
      <Switch defaultChecked />
    </div>
  );
}
