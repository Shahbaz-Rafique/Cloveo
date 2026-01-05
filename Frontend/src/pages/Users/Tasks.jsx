import { Search, Filter } from "lucide-react";
import TaskCard from "../../components/User/Dashboard/TaskCard";

export default function Tasks() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <main className="max-w-7xl mx-auto px-5 sm:px-6 pb-16">
        {/* Page Header */}
        <div className="pt-10 mb-10">
          <p className="text-gray-400 text-sm tracking-widest uppercase mb-2">
            Tasks
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Available Tasks
          </h2>

          <p className="text-gray-500 max-w-2xl">
            Browse available microtasks. Complete tasks accurately to increase
            your trust score and unlock higher-paying opportunities.
          </p>
        </div>

        {/* Filters Bar */}
        <div
          className="
            bg-white/70 backdrop-blur-xl
            border border-gray-200
            rounded-3xl
            px-4 sm:px-6
            py-4
            mb-12
            flex flex-col sm:flex-row
            gap-4
            items-center
            justify-between
            shadow-sm
          "
        >
          {/* Search */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="
                w-full
                pl-12 pr-4 py-3
                rounded-full
                bg-gray-50
                border border-gray-200
                text-sm
                focus:outline-none
                focus:ring-2 focus:ring-blue-500/30
              "
            />
          </div>

          {/* Filters */}
          <div className="flex gap-3 w-full sm:w-auto">
            <select className="filter-select">
              <option>All Categories</option>
              <option>Post Making</option>
              <option>Reddit Posting</option>
              <option>Data Entry</option>
            </select>

            <select className="filter-select">
              <option>Any Price</option>
              <option>$1 – $5</option>
              <option>$5 – $20</option>
            </select>

            <button
              className="
                flex items-center gap-2
                px-4 py-3
                rounded-full
                bg-gray-900 text-white
                text-sm font-medium
                hover:bg-gray-800
                transition
              "
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TaskCard
            title="Post Making"
            description="Create memes or short posts based on given prompts."
            priceRange="$5 – $20"
          />

          <TaskCard
            title="Voting"
            description="Rate posts as Not Engaging, Engaging, or Very Engaging to help approve viral content."
            priceRange="$0.01 per vote"
          />

          <TaskCard
            title="Reddit Posting"
            description="Post or comment on Reddit following clear guidelines."
            priceRange="$1 – $5"
          />

          <TaskCard
            title="Comment Engagement"
            description="Engage with posts using natural comments."
            priceRange="$2 – $8"
          />

          <TaskCard
            title="Moderation Task"
            description="Review content for quality and compliance."
            priceRange="$10 – $25"
            locked
          />
        </div>

        {/* Empty / Load More Placeholder */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm">
            More tasks are added regularly. Check back soon.
          </p>
        </div>
      </main>
    </div>
  );
}
