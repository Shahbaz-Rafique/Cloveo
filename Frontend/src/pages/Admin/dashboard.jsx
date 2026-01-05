import {
  Users,
  ClipboardList,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Platform overview & real-time system insights
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          label="Total Users"
          value="12,480"
          trend="+8.4%"
        />
        <StatCard
          icon={ClipboardList}
          label="Active Tasks"
          value="1,284"
          trend="+3.1%"
        />
        <StatCard
          icon={DollarSign}
          label="Total Payouts"
          value="$42,390"
          trend="+12.9%"
        />
        <StatCard
          icon={AlertTriangle}
          label="Fraud Alerts"
          value="17"
          danger
        />
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* LEFT (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          {/* TASK STATS */}
          <div className="bg-white rounded-2xl border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Task Performance
            </h3>

            <div className="grid sm:grid-cols-3 gap-4">
              <MiniStat
                icon={CheckCircle}
                label="Approved"
                value="8,340"
                color="green"
              />
              <MiniStat
                icon={XCircle}
                label="Rejected"
                value="1,120"
                color="red"
              />
              <MiniStat
                icon={TrendingUp}
                label="Success Rate"
                value="88.2%"
                color="blue"
              />
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-2xl border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Recent Activity
            </h3>

            <ul className="space-y-4">
              <ActivityItem
                title="Task Approved"
                description="Post Creation – r/funny"
                time="2 minutes ago"
              />
              <ActivityItem
                title="User Suspended"
                description="Suspicious voting behavior detected"
                time="12 minutes ago"
              />
              <ActivityItem
                title="Payout Processed"
                description="$120 sent to PayPal"
                time="1 hour ago"
              />
            </ul>
          </div>
        </div>

        {/* RIGHT (1/3) */}
        <div className="space-y-6">
          {/* SYSTEM HEALTH */}
          <div className="bg-white rounded-2xl border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              System Health
            </h3>

            <HealthRow label="Task Engine" status="Operational" />
            <HealthRow label="Voting System" status="Operational" />
            <HealthRow label="Payment Gateway" status="Degraded" />
            <HealthRow label="Fraud Detection" status="Operational" />
          </div>

          {/* ALERTS */}
          <div className="bg-white rounded-2xl border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Critical Alerts
            </h3>

            <AlertBox text="Multiple accounts detected from same IP" />
            <AlertBox text="Unusual voting spike detected" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function StatCard({ icon: Icon, label, value, trend, danger }) {
  return (
    <div
      className={`rounded-2xl border p-5 bg-white ${
        danger ? "border-red-200" : "border-gray-200"
      }`}
    >
      <div className="flex items-center justify-between">
        <Icon
          className={`w-6 h-6 ${
            danger ? "text-red-500" : "text-[#53a3ff]"
          }`}
        />
        {trend && (
          <span className="text-xs font-semibold text-green-600">
            {trend}
          </span>
        )}
      </div>

      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value, color }) {
  const colors = {
    green: "text-green-600 bg-green-50",
    red: "text-red-600 bg-red-50",
    blue: "text-blue-600 bg-blue-50",
  };

  return (
    <div className="rounded-xl border p-4 flex items-center gap-4">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${colors[color]}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-bold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function ActivityItem({ title, description, time }) {
  return (
    <li className="flex items-start justify-between">
      <div>
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <span className="text-xs text-gray-400">{time}</span>
    </li>
  );
}

function HealthRow({ label, status }) {
  const ok = status === "Operational";

  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-gray-700">{label}</span>
      <span
        className={`text-xs font-semibold px-2 py-1 rounded-full ${
          ok
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {status}
      </span>
    </div>
  );
}

function AlertBox({ text }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-200 mb-2">
      <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
      <p className="text-sm text-red-700">{text}</p>
    </div>
  );
}
