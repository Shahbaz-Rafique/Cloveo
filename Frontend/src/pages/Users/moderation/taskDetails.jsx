import React from "react";
import { Link, useParams } from "react-router-dom";
import { ClipboardCheck, MessageSquare, User } from "lucide-react";

// Dummy submissions for all 5 moderation types
const submissionsData = {
  mod1: [
    { id: "post1", title: "Reddit Post #1", content: "This is Reddit post #1", type: "Post Moderation", pay: "$0.50" },
    { id: "post2", title: "Reddit Post #2", content: "This is Reddit post #2", type: "Post Moderation", pay: "$0.50" },
  ],
  mod2: [
    { id: "comment1", title: "Comment #1", comment: "This is Reddit comment #1", type: "Comment Moderation", pay: "$0.25" },
    { id: "comment2", title: "Comment #2", comment: "This is Reddit comment #2", type: "Comment Moderation", pay: "$0.25" },
  ],
  mod3: [
    { id: "user1", title: "User Submission #1", content: "User submitted content #1", type: "Content Verification", pay: "$0.30" },
  ],
  mod4: [
    { id: "proof1", title: "Screenshot #1", screenshot: "https://via.placeholder.com/400x200", type: "Proof Moderation", pay: "$0.40" },
    { id: "proof2", title: "Screenshot #2", screenshot: "https://via.placeholder.com/400x200", type: "Proof Moderation", pay: "$0.40" },
  ],
  mod5: [
    { id: "vote1", title: "Voting Result #1", result: "Votes: 12 approve / 3 reject", type: "Voting Moderation", pay: "$0.35" },
  ],
};

// Function to pick icon based on task type
const getIcon = (type) => {
  switch (type) {
    case "Post Moderation":
      return <ClipboardCheck size={28} className="text-green-600" />;
    case "Comment Moderation":
      return <MessageSquare size={28} className="text-blue-500" />;
    case "Content Verification":
      return <User size={28} className="text-purple-500" />;
    case "Proof Moderation":
      return <ClipboardCheck size={28} className="text-yellow-500" />;
    case "Voting Moderation":
      return <MessageSquare size={28} className="text-pink-500" />;
    default:
      return <ClipboardCheck size={28} className="text-gray-500" />;
  }
};

export default function ModerationTaskPage({ task }) {
  const { id } = useParams();
  const submissions = submissionsData[id] || [];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Moderation Task</h1>
      <p className="text-gray-500 mb-6">{submissions.length} submissions available</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {submissions.map((sub) => (
          <div
            key={sub.id}
            className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="mb-4">{getIcon(sub.type)}</div>
              <h2 className="text-lg font-semibold mb-2">{sub.title}</h2>
              <p className="text-gray-600 text-sm mb-4">
                {sub.content || sub.comment || sub.screenshot || sub.result}
              </p>
            </div>
            <div className="flex justify-between items-center mt-auto mb-4">
              <div className="text-sm text-gray-500">{sub.type}</div>
              <div className="text-blue-600 font-semibold">{sub.pay}</div>
            </div>
            <Link
              to={`/user/moderation/${id}/submission/${sub.id}`}
              className="w-full bg-blue-500 text-white py-2 rounded-lg text-center hover:bg-blue-600 transition"
            >
              View Submission
            </Link>
          </div>
        ))}
      </div>

      <Link
        to="/user/moderation"
        className="mt-6 block text-blue-600 hover:underline text-center"
      >
        Back to Moderation Tasks
      </Link>
    </div>
  );
}
