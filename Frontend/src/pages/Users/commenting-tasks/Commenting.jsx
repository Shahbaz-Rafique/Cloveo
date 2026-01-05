import React from "react";
import { MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const mockCommentTasks = [
  {
    id: "c1",
    subreddit: "r/AskReddit",
    pay: 0.3,
    preview: "Cycling completely changed my mental health...",
    title: "What's a hobby that changed your life?",
    type: "Text post",
  },
  {
    id: "c2",
    subreddit: "r/funny",
    pay: 0.25,
    preview: "This made my day 😂 totally relatable",
    title: "He almost forgot the cake",
    type: "Image post",
  },
];

export default function CommentingTasksList() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Commenting Tasks</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {mockCommentTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex flex-col justify-between hover:shadow-lg transition"
          >
            {/* Post Preview */}
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                {task.title}
              </h3>
              <p className="text-sm text-gray-500 mb-2">{task.type}</p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MessageSquare size={16} />
                {task.subreddit}
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex justify-between items-center mt-auto">
              <span className="text-gray-900 font-bold text-lg">
                ${task.pay.toFixed(2)}
              </span>
              <Link
                to={`/user/commenting/${task.id}`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
              >
                View Task
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
