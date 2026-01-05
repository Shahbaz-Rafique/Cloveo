import React from "react";
import { CheckCircle, XCircle, Clock } from "lucide-react";

// Mock data
const mockTaskHistory = [
  {
    id: "t1",
    title: "Post Making - Bicycles Meme",
    type: "Post Creation",
    subreddit: "r/funny",
    pay: 15,
    status: "Approved",
    date: "2026-01-03",
  },
  {
    id: "t2",
    title: "Voting Task - Funny Cat Post",
    type: "Voting",
    subreddit: "r/funny",
    pay: 0.1,
    status: "Completed",
    date: "2026-01-02",
  },
  {
    id: "t3",
    title: "Reddit Posting - He almost forgot the cake",
    type: "Reddit Posting",
    subreddit: "r/funny",
    pay: 0.5,
    status: "Pending",
    date: "2026-01-01",
  },
  {
    id: "t4",
    title: "Comment Engagement - Relatable Post",
    type: "Comment Engagement",
    subreddit: "r/funny",
    pay: 2,
    status: "Rejected",
    date: "2025-12-31",
  },
];

const getStatusBadge = (status) => {
  switch (status) {
    case "Approved":
    case "Completed":
      return (
        <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
          <CheckCircle size={16} />
          {status}
        </span>
      );
    case "Rejected":
      return (
        <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
          <XCircle size={16} />
          {status}
        </span>
      );
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1 text-yellow-600 font-semibold">
          <Clock size={16} />
          {status}
        </span>
      );
    default:
      return status;
  }
};

export default function TaskHistory() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Task History</h1>

      <div className="overflow-x-auto bg-white border border-gray-200 rounded-2xl shadow-sm">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Subreddit</th>
              <th className="px-6 py-4">Pay</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {mockTaskHistory.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-900">
                  {task.title}
                </td>
                <td className="px-6 py-4 text-gray-600">{task.type}</td>
                <td className="px-6 py-4 text-gray-500">
                  {task.subreddit || "-"}
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900">
                  ${task.pay}
                </td>
                <td className="px-6 py-4">{getStatusBadge(task.status)}</td>
                <td className="px-6 py-4 text-gray-500">{task.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
