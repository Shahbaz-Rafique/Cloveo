import React, { useEffect, useState } from "react";

const VOTE_OPTIONS = [
  {
    key: "not_engaging",
    label: "Not engaging",
    desc: "Boring or doesn’t belong in this subreddit.",
  },
  {
    key: "engaging",
    label: "Engaging",
    desc: "Interesting, I would upvote this.",
  },
  {
    key: "very_engaging",
    label: "Very engaging",
    desc: "I’d upvote, save, or comment on this.",
  },
];

const mockVotingTasks = [
  {
    id: "task_1",
    subreddit: "r/AskReddit",
    title: "What’s a small habit that improved your life?",
    content:
      "For me it was cycling every morning. Just 10 minutes made a huge difference.",
    mediaUrl: null,
    requiredVotes: 10,
  },
  {
    id: "task_2",
    subreddit: "r/funny",
    title: "He almost forgot the cake",
    content: "",
    mediaUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
    requiredVotes: 10,
  },
  {
    id: "task_3",
    subreddit: "r/AITA",
    title: "AITA for refusing to lend my bike?",
    content:
      "My neighbor keeps borrowing my bicycle and returning it broken...",
    mediaUrl: null,
    requiredVotes: 10,
  },
];


export default function VotingTaskPage() {
  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [selectedVote, setSelectedVote] = useState(null);
  const [cooldown, setCooldown] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  // Load dummy tasks
  useEffect(() => {
    setTasks(mockVotingTasks);
    setCurrentTask(mockVotingTasks[0]);
  }, []);

  // Cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => {
      setCooldown((c) => c - 1);
    }, 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  function submitVote() {
    if (!selectedVote || cooldown > 0) return;

    // Remove current task from queue
    const remaining = tasks.filter((t) => t.id !== currentTask.id);

    setTasks(remaining);
    setCompletedCount((c) => c + 1);
    setSelectedVote(null);
    setCooldown(10);

    // Load next task after cooldown
    setTimeout(() => {
      setCurrentTask(remaining[0] || null);
    }, 10000);
  }

  if (!currentTask) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-semibold">
          No voting tasks available
        </h2>
        <p className="text-gray-500 mt-2">
          You’ve completed all available voting tasks.
        </p>

        <p className="mt-4 text-sm text-gray-400">
          Votes completed: {completedCount}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Voting Task</h1>

      <div className="bg-white border rounded-xl p-4 mb-6">
        <p className="text-xs text-gray-500 mb-2">
          Subreddit: <strong>{currentTask.subreddit}</strong>
        </p>

        <h2 className="text-lg font-semibold mb-3">
          {currentTask.title}
        </h2>

        {currentTask.content && (
          <p className="whitespace-pre-wrap text-gray-800">
            {currentTask.content}
          </p>
        )}

        {currentTask.mediaUrl && (
          <img
            src={currentTask.mediaUrl}
            alt="Voting content"
            className="mt-4 rounded-lg max-h-[400px]"
          />
        )}
      </div>

      <div className="space-y-3">
        {VOTE_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            onClick={() => setSelectedVote(opt.key)}
            className={`w-full text-left border rounded-lg p-4 transition ${
              selectedVote === opt.key
                ? "border-black bg-gray-100"
                : "border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="font-medium">{opt.label}</div>
            <div className="text-sm text-gray-500">
              {opt.desc}
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={submitVote}
        disabled={!selectedVote || cooldown > 0}
        className="mt-6 w-full bg-black text-white py-3 rounded-lg disabled:opacity-50"
      >
        {cooldown > 0
          ? `Next vote available in ${cooldown}s`
          : "Submit Vote (+$0.01)"}
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Your votes affect your voting reputation. Repeated incorrect
        votes may lead to suspension.
      </p>
    </div>
  );
}
