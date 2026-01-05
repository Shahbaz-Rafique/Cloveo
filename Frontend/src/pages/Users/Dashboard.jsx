import StatsCard from "../../components/User/Dashboard/Stats";
import TaskCard from "../../components/User/Dashboard/TaskCard";
import bulb from "../../assets/bulb.png";

// Main Dashboard Component
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="max-w-7xl mx-auto px-6 pb-12">
        {/* Dashboard Title */}
        <div className="mb-10">
          <p className="text-gray-400 text-base mb-3 tracking-wide">
            Your Dashboard
          </p>
          <h2 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
            All Available Tasks
          </h2>
          <p className="text-gray-500 text-base">
            Choose from hundreds of live microtasks and start earning instantly.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
          <StatsCard value="$145.50" label="Total Earned" />
          <StatsCard value="420" label="Tasks Completed" highlight={true} />
          <StatsCard value="30" label="Tasks Pending" />
          <StatsCard value="$20.50" label="Balance" showWithdraw={true} />
        </div>

        {/* Achievement Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-100 rounded-3xl p-5 mb-14 flex items-center gap-4 shadow-sm">
          <div>
            <img src={bulb} alt="" className="w-6 h-6" />
          </div>

          <p className="text-gray-700 text-base">
            <span className="font-bold text-[#53a3ff]">Complete 10 tasks</span>{" "}
            to unlock Moderation opportunities and earn extra!
          </p>
        </div>

        {/* Task Categories */}
        <div>
          <h3 className="text-4xl font-bold text-gray-900 mb-10">
            Task Categories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TaskCard
              title="Post Making"
              description="Create memes or written posts based on requirements."
              priceRange="$5-$20"
            />
            <TaskCard
              title="Reddit Posting"
              description="Post or comment on Reddit as instructed."
              priceRange="$1-$5"
            />
            <TaskCard
              title="Data Entry"
              description="Complete data entry tasks with high accuracy."
              priceRange="$3-$10"
              locked={true}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
