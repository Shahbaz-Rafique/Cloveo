import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

// Dummy submissions (same as above)
const submissionsData = {
  mod1: [
    { id: "post1", title: "Reddit Post #1", content: "This is Reddit post #1" },
    { id: "post2", title: "Reddit Post #2", content: "This is Reddit post #2" },
  ],
  mod2: [
    { id: "comment1", title: "Comment #1", comment: "This is Reddit comment #1" },
    { id: "comment2", title: "Comment #2", comment: "This is Reddit comment #2" },
  ],
  mod3: [
    { id: "user1", title: "User Submission #1", content: "User submitted content #1" },
  ],
  mod4: [
    { id: "proof1", title: "Screenshot #1", screenshot: "https://via.placeholder.com/400x200" },
  ],
  mod5: [
    { id: "vote1", title: "Voting Result #1", result: "Votes: 12 approve / 3 reject" },
  ],
};

export default function ModerationTaskSubmission({ task }) {
  const { id, submissionId } = useParams();
  const submission = (submissionsData[id] || []).find((s) => s.id === submissionId);

  const [status, setStatus] = useState("pending");
  const [feedback, setFeedback] = useState("");

  if (!submission) return <p>Submission not found</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ taskId: id, submissionId: submission.id, status, feedback });
    alert("Moderation submitted!");
    setStatus("pending");
    setFeedback("");
  };

  // Render submission data depending on type
  const renderSubmissionContent = () => {
    switch (id) {
      case "mod1":
        return <p className="mb-4 text-gray-700">{submission.content}</p>;
      case "mod2":
        return <p className="mb-4 text-gray-700">{submission.comment}</p>;
      case "mod3":
        return <p className="mb-4 text-gray-700">{submission.content}</p>;
      case "mod4":
        return (
          <img
            src={submission.screenshot}
            alt="Screenshot"
            className="mb-4 border rounded-lg"
          />
        );
      case "mod5":
        return <p className="mb-4 text-gray-700">{submission.result}</p>;
      default:
        return <p>No content available</p>;
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-4">{submission.title}</h1>

      {renderSubmissionContent()}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 text-gray-700">Moderation Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option value="pending">Pending</option>
            <option value="approved">Approve</option>
            <option value="rejected">Reject</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 text-gray-700">Feedback (Optional)</label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={4}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
          Submit Moderation
        </button>
      </form>

      <Link
        to={`/user/moderation/${id}`}
        className="mt-4 block text-blue-600 hover:underline"
      >
        Back to Submissions
      </Link>
    </div>
  );
}
