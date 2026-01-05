import React from "react";
import { User, MessageSquare, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";

// Dummy moderation tasks
const moderationTasks = [
  {
    id: "mod1",
    icon: <ClipboardCheck size={28} className="text-green-600" />,
    title: "Approve Reddit Post",
    description: "Review a Reddit post submission and approve or reject it according to the instructions.",
    pay: "$0.50",
    type: "Post Moderation",
  },
  {
    id: "mod2",
    icon: <MessageSquare size={28} className="text-blue-500" />,
    title: "Approve Reddit Comment",
    description: "Moderate a user-submitted Reddit comment and ensure it follows the task instructions.",
    pay: "$0.25",
    type: "Comment Moderation",
  },
  {
    id: "mod3",
    icon: <User size={28} className="text-purple-500" />,
    title: "Check User Submission Accuracy",
    description: "Verify user-submitted content meets the requirements for Reddit posting tasks.",
    pay: "$0.30",
    type: "Content Verification",
  },
  {
    id: "mod4",
    icon: <ClipboardCheck size={28} className="text-yellow-500" />,
    title: "Verify Screenshot Proofs",
    description: "Review screenshots submitted as proof for commenting tasks and approve or reject accordingly.",
    pay: "$0.40",
    type: "Proof Moderation",
  },
  {
    id: "mod5",
    icon: <MessageSquare size={28} className="text-pink-500" />,
    title: "Moderate Voting Task Results",
    description: "Check voting results on submitted posts to ensure votes are consistent and valid.",
    pay: "$0.35",
    type: "Voting Moderation",
  },
];

export default function ModerationCategory() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">
        Tasks in <span className="text-black">Moderation Category</span>
      </h1>
      <p className="text-gray-500 mb-6">{moderationTasks.length} tasks available</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {moderationTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="mb-4">{task.icon}</div>
              <h2 className="text-lg font-semibold mb-2">{task.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{task.description}</p>
            </div>
            <div className="flex justify-between items-center mt-auto">
              <div className="text-sm text-gray-500">{task.type}</div>
              <div className="text-blue-600 font-semibold">{task.pay}</div>
            </div>
            <Link
              to={`/user/moderation/${task.id}`}
              className="mt-4 w-full bg-[#53a3ff] text-white py-2 rounded-lg text-center hover:bg-gray-800 transition"
            >
              View Task
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
