import { DollarSign, Clock, CheckCircle, TrendingUp } from "lucide-react";

export default function Earnings() {
  const earnings = {
    total: 1240.5,
    available: 860.25,
    pending: 380.25,
  };

  const breakdown = [
    { type: "Post Creation", amount: 540 },
    { type: "Voting", amount: 120.5 },
    { type: "Moderation", amount: 310 },
    { type: "Reddit Posting", amount: 270 },
  ];

  const recentEarnings = [
    {
      id: 1,
      task: "Post Creation",
      description: "r/AskReddit submission approved",
      amount: 30,
      status: "Approved",
      date: "Jan 6, 2026",
    },
    {
      id: 2,
      task: "Voting",
      description: "10 votes completed",
      amount: 0.1,
      status: "Approved",
      date: "Jan 6, 2026",
    },
    {
      id: 3,
      task: "Moderation",
      description: "Submission reviewed",
      amount: 0.05,
      status: "Pending",
      date: "Jan 5, 2026",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Earnings</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard
          title="Total Earnings"
          value={`$${earnings.total}`}
          icon={<TrendingUp />}
        />
        <SummaryCard
          title="Available Balance"
          value={`$${earnings.available}`}
          icon={<CheckCircle />}
        />
        <SummaryCard
          title="Pending Earnings"
          value={`$${earnings.pending}`}
          icon={<Clock />}
        />
      </div>

      {/* Withdraw Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border mb-10 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold mb-1">
            Withdrawable Balance
          </h2>
          <p className="text-gray-500">
            Funds available for withdrawal
          </p>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <span className="text-2xl font-bold text-green-600">
            ${earnings.available}
          </span>
          <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition">
            Withdraw
          </button>
        </div>
      </div>

      {/* Earnings Breakdown */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border mb-10">
        <h2 className="text-xl font-semibold mb-4">
          Earnings by Task Type
        </h2>
        <div className="space-y-4">
          {breakdown.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center"
            >
              <span className="text-gray-700">{item.type}</span>
              <span className="font-semibold">${item.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Earnings Table */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h2 className="text-xl font-semibold mb-4">
          Recent Earnings
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="py-3">Task</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentEarnings.map((item) => (
                <tr
                  key={item.id}
                  className="border-b last:border-0"
                >
                  <td className="py-3 font-medium">
                    {item.task}
                  </td>
                  <td className="text-gray-600">
                    {item.description}
                  </td>
                  <td className="font-semibold">
                    ${item.amount}
                  </td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="text-gray-500">
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function SummaryCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border flex items-center justify-between">
      <div>
        <p className="text-gray-500 mb-1">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className="bg-gray-100 p-3 rounded-xl text-gray-700">
        {icon}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles =
    status === "Approved"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${styles}`}
    >
      {status}
    </span>
  );
}
