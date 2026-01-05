import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import upload from '../../../assets/upload.png';

const mockTaskMap = {
  c1: {
    subreddit: "r/AskReddit",
    targetPost: "https://www.reddit.com/r/AskReddit/comments/xxxxxx/",
    commentText:
      "Cycling completely changed my mental health. It gave me clarity and discipline.",
    instructions: "Post this exact comment. Do not edit. Keep it visible.",
    pay: 0.3,
  },
  c2: {
    subreddit: "r/funny",
    targetPost: "https://www.reddit.com/r/funny/comments/yyyyyy/",
    commentText: "This is way too relatable 😂 happened to me last week",
    instructions: "Post this comment and ensure it remains visible.",
    pay: 0.25,
  },
};

export default function CommentingTaskDetail() {
  const { id } = useParams();
  const task = mockTaskMap[id];

  const [proofUrl, setProofUrl] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (!task) {
    return <div className="p-8 text-center text-gray-500">Task not found</div>;
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setScreenshot(e.target.files[0]);
      setProofUrl(""); // clear URL if user uploads screenshot
    }
  };

  const canSubmit = proofUrl || screenshot;

  const submitProof = () => {
    if (!canSubmit) return;
    // simulate submission
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="bg-white border rounded-xl p-8 text-center max-w-md">
          <MessageSquare size={52} className="mx-auto text-green-600 mb-4" />
          <h2 className="text-xl font-bold mb-2">Comment Submitted</h2>
          <p className="text-gray-600 mb-6">Your submission is under review.</p>

          <div className="flex gap-3">
            <Link
              to="/tasks/commenting"
              className="flex-1 bg-black text-white py-3 rounded-lg text-center"
            >
              More Tasks
            </Link>
            <Link
              to="/tasks/history"
              className="flex-1 border py-3 rounded-lg text-center"
            >
              History
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Commenting Task</h1>

      <p className="text-sm text-gray-500 mb-2">
        Subreddit: <strong>{task.subreddit}</strong>
      </p>

      <p className="text-sm text-gray-500 mb-4">
        Pay: <strong>${task.pay.toFixed(2)}</strong>
      </p>

      {/* Instructions */}
      <div className="border-l-4 border-black bg-gray-50 p-4 mb-6">
        <p className="font-medium mb-1">Instructions</p>
        <p className="text-sm">{task.instructions}</p>
      </div>

      {/* Target Post */}
      <div className="bg-white border rounded-xl p-4 mb-6">
        <p className="font-semibold mb-2">Target Post</p>
        <a
          href={task.targetPost}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 break-all text-sm underline"
        >
          {task.targetPost}
        </a>
      </div>

      {/* Comment Content */}
      <div className="bg-white border rounded-xl p-4 mb-6">
        <p className="font-semibold mb-2">Comment to Post</p>
        <div className="border rounded-md p-3 bg-gray-50 text-sm whitespace-pre-wrap">
          {task.commentText}
        </div>
      </div>

      {/* Proof Submission */}
      <div className="bg-white border rounded-xl p-4">
        <p className="font-medium mb-2">Submit Proof</p>

        {/* URL */}
        <label className="block text-sm font-medium mb-1">Comment URL</label>
        <input
          type="url"
          placeholder="https://www.reddit.com/r/..."
          value={proofUrl}
          onChange={(e) => {
            setProofUrl(e.target.value);
            setScreenshot(null); // clear screenshot if typing URL
          }}
          className="w-full border rounded-md p-2 mb-4"
        />

        {/* Screenshot */}
        <p className="text-sm text-gray-500 mb-4">Or Upload Proof (Screenshot)</p>

        <div className="border-2 border-dashed border-[#53a3ff]/40 bg-[#53a3ff]/10 rounded-xl p-10 text-center mb-6 cursor-pointer hover:bg-[#53a3ff]/15 transition">
          <div className="flex flex-col items-center gap-3">
            <div>
              <img src={upload} alt="" className="w-24 h-24" />
            </div>
            <p className="text-sm font-bold text-gray-700 -mt-5">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-gray-400 -mt-2">PNG, JPG up to 10MB</p>
          </div>
        </div>
        {screenshot && (
          <p className="text-gray-500 text-sm mb-2">
            Selected file: {screenshot.name}
          </p>
        )}

        <button
          disabled={!canSubmit}
          onClick={submitProof}
          className="w-full bg-black text-white py-3 rounded-lg disabled:opacity-50"
        >
          Submit Proof
        </button>
      </div>
    </div>
  );
}
