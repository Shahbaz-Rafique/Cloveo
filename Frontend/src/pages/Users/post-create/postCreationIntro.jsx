import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PostCreationIntro() {
  const navigate = useNavigate();
  const [tutorialCompleted, setTutorialCompleted] = useState(false);

  useEffect(() => {
    const completed = localStorage.getItem("postCreationTutorial");
    if (completed === "true") {
      setTutorialCompleted(true);
    }
  }, []);

  const completeTutorial = () => {
    localStorage.setItem("postCreationTutorial", "true");
    setTutorialCompleted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
      {/* Title */}
      <h1 className="text-3xl font-semibold">
        Post Creation Task
      </h1>

      {/* Short Explanation */}
      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-medium mb-2">What you’ll be doing</h2>
        <p className="text-gray-600">
          Your task is to create engaging, natural Reddit posts that feel
          authentic and belong in the chosen subreddit. Posts should be
          interesting enough that real Reddit users would upvote or engage
          with them.
        </p>
      </div>

      {/* Viral Examples */}
      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-medium mb-4">
          Examples of Viral Reddit Posts
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>
            A relatable story on <b>r/AITA</b> that sparks debate
          </li>
          <li>
            A clever observation on <b>r/AskReddit</b> with hundreds of comments
          </li>
          <li>
            A funny image or meme that naturally fits <b>r/funny</b>
          </li>
          <li>
            A simple post that makes people think or react emotionally
          </li>
        </ul>
      </div>

      {/* Warning */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h2 className="text-xl font-medium text-red-700 mb-2">
          Important Warning
        </h2>
        <p className="text-red-600">
          Low-effort, boring, forced, or spam-like posts will be rejected.
          Rejected posts do not receive payment. Make sure your content feels
          natural and genuinely engaging.
        </p>
      </div>

      {/* Earning Rules */}
      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-medium mb-4">How you earn</h2>
        <ul className="space-y-2 text-gray-700">
          <li>• Your post is reviewed by real users</li>
          <li>• 10 total votes are collected</li>
          <li>• <b>5+ “Engaging”</b> → Earn <b>$10 AUD</b></li>
          <li>• <b>5+ “Very Engaging”</b> → Earn <b>$15 AUD</b></li>
          <li>• <b>3+ “Not Engaging”</b> → Rejected (no payment)</li>
        </ul>
      </div>

      {/* Tutorial Requirement */}
      {!tutorialCompleted ? (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h2 className="text-xl font-medium text-blue-700 mb-2">
            Tutorial Required
          </h2>
          <p className="text-blue-600 mb-4">
            You must complete a short tutorial explaining how post creation
            and voting works before you can continue.
          </p>
          <button
            onClick={completeTutorial}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Complete Tutorial
          </button>
        </div>
      ) : (
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/user/post-creation")}
            className="px-8 py-3 rounded-lg bg-black text-white hover:bg-gray-800"
          >
            Start Post Creation
          </button>
        </div>
      )}
    </div>
  );
}
