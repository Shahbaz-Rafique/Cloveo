import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TaskCard({
  title,
  description,
  priceRange,
  locked = false,
}) {
  const navigate = useNavigate();

  const handleRedirect = (title) => {
    switch (title) {
      case "Post Making":
        navigate("/user/post-creation-intro");
        break;
      case "Voting":
        navigate("/user/voting");
        break;
      case "Reddit Posting":
        navigate("/user/reddit-posting");
        break;
      case "Comment Engagement":
        navigate("/user/commenting");
        break;
      case "Moderation Task":
        navigate("/user/moderation");
        break;
      default:
        console.warn("No route defined for:", title);
    }
  };

  return (
    <div className="relative bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden">
      {/* Content */}
      <div className={locked ? "blur-sm pointer-events-none select-none" : ""}>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>

        <p className="text-gray-500 text-sm mb-5 leading-relaxed min-h-[40px]">
          {description}
        </p>

        <div className="text-[#53a3ff] text-xl font-bold mb-6">
          {priceRange}{" "}
          <span className="text-sm font-normal text-gray-400">per task</span>
        </div>

        <button
          onClick={() => handleRedirect(title)}
          className="w-full py-3.5 rounded-full font-semibold transition 
                     bg-[#53a3ff] text-white 
                     hover:shadow-lg hover:shadow-[#53a3ff]/40 hover:-translate-y-0.5"
        >
          View Tasks
        </button>
      </div>

      {/* Locked Overlay */}
      {locked && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white rounded-full p-4 shadow-xl">
            <Lock className="w-6 h-6 text-[#53a3ff]" />
          </div>
        </div>
      )}
    </div>
  );
}
