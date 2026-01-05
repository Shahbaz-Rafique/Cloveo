import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Image, FileText } from "lucide-react";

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
  {
    id: "post_task_2",
    subreddit: "r/AskReddit",
    title: "What’s a hobby that changed your life?",
    content: "For me, cycling helped me reset mentally and physically.",
    mediaUrl: null,
    instructions: "Post this as a text post. Do not edit the wording.",
    proofType: "url",
    pay: 0.5,
  },
];

export default function RedditPostingTaskList() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(mockRedditPostingTasks);
  }, []);

  const getIcon = (task) => {
    return task.mediaUrl ? (
      <Image size={28} className="text-green-600" />
    ) : (
      <FileText size={28} className="text-blue-500" />
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Reddit Posting Tasks</h1>
      <p className="text-gray-500 mb-6">{tasks.length} tasks available</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="mb-4">{getIcon(task)}</div>
              <h2 className="text-lg font-semibold mb-2 line-clamp-2">{task.title}</h2>
              <p className="text-gray-600 text-sm mb-4">
                {task.mediaUrl ? "Image post" : "Text post"}
              </p>
            </div>
            <div className="flex justify-between items-center mt-auto mb-4">
              <div className="text-sm text-gray-500">{task.subreddit}</div>
              <div className="text-blue-600 font-semibold">${task.pay.toFixed(2)}</div>
            </div>
            <button
              onClick={() => navigate(`/user/reddit-posting/${task.id}`)}
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              View Task
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
