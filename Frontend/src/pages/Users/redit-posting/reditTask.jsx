import React, { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockRedditPostingTasks = [
  {
    id: "post_task_1",
    subreddit: "r/funny",
    title: "He almost forgot the cake",
    content: "",
    mediaUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    instructions: "Post this image to r/funny using the exact title above.",
    proofType: "url",
    pay: 0.5,
  },
];

export default function RedditPostingTaskPage() {
  const [task, setTask] = useState(null);
  const [proof, setProof] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTask(mockRedditPostingTasks[0]);
  }, []);

  function submitProof() {
    if (!proof) return;

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setCompleted(true);
    }, 1500);
  }

  /* =======================
     SUCCESS STATE (CENTERED)
     ======================= */
  if (completed) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="bg-white border rounded-2xl p-8 text-center max-w-md w-full">
          <CheckCircle size={56} className="mx-auto text-green-600 mb-4" />

          <h2 className="text-2xl font-bold mb-2">
            Task Submitted Successfully
          </h2>

          <p className="text-gray-600 mb-6">
            Your Reddit post has been submitted and is under review. Earnings
            will be credited once approved.
          </p>

          <button
            onClick={() => navigate("/user/reddit-posting")}
            className="w-full bg-black text-white py-3 rounded-lg"
          >
            Back to Tasks
          </button>
        </div>
      </div>
    );
  }

  if (!task) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Reddit Posting Task</h1>

      {/* Task Info */}
      <div className="bg-white border rounded-xl p-4 mb-6">
        <p className="text-xs text-gray-500 mb-1">
          Subreddit: <strong>{task.subreddit}</strong>
        </p>

        <p className="text-xs text-gray-500 mb-3">
          Payment: <strong>${task.pay.toFixed(2)}</strong>
        </p>

        <h2 className="text-lg font-semibold mb-2">Title to Use</h2>
        <div className="border rounded-md p-3 bg-gray-50 mb-4">
          {task.title}
        </div>

        {task.content && (
          <>
            <h3 className="font-medium mb-2">Post Body</h3>
            <div className="border rounded-md p-3 bg-gray-50 mb-4 whitespace-pre-wrap">
              {task.content}
            </div>
          </>
        )}

        {task.mediaUrl && (
          <>
            <h3 className="font-medium mb-2">Media</h3>
            <img
              src={task.mediaUrl}
              alt="Post media"
              className="rounded-lg max-h-[400px]"
            />
          </>
        )}
      </div>

      {/* Instructions */}
      <div className="border-l-4 border-black bg-gray-50 p-4 mb-6">
        <p className="font-medium mb-1">Instructions</p>
        <p className="text-sm text-gray-700">{task.instructions}</p>
      </div>

      {/* Proof Submission */}
      <div className="bg-white border rounded-xl p-4">
        <label className="block text-sm font-medium mb-2">
          Proof of Posting (Reddit URL)
        </label>

        <input
          type="url"
          placeholder="https://www.reddit.com/r/..."
          value={proof}
          onChange={(e) => setProof(e.target.value)}
          className="w-full border rounded-md p-2 mb-4"
        />

        <button
          onClick={submitProof}
          disabled={!proof || submitting}
          className="w-full bg-black text-white py-3 rounded-lg disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Proof & Complete Task"}
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        Submissions are automatically reviewed for accuracy.
      </p>
    </div>
  );
}
