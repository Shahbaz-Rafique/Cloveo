export default function Tasks() {
  const tasks = [
    {
      title: "Design A Meme",
      description: "Create a funny meme for r/funny",
      price: "$20",
      period: "per post",
    },
    {
      title: "Post To Reddit",
      description: "Make this post on r/woosh subreddit",
      price: "$1",
      period: "",
      highlighted: true,
    },
    {
      title: "Moderation",
      description: "Approve/reject other users' work",
      price: "$0.05",
      period: "per action",
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f8f8]">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-8">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Start with These
            <br />
            Simple Tasks
          </h1>

          <div className="lg:text-right pt-2">
            <p className="text-gray-600 max-w-md leading-relaxed mb-5">
              Complete simple online tasks, follow clear instructions,
              and get paid instantly — it's that easy with Cloveo.
            </p>
            <button className="w-full lg:w-auto bg-[#53a3ff] hover:bg-blue-600 text-white px-10 py-3 rounded-full font-medium transition-colors text-base">
              Explore Task
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-3xl shadow-lg p-4 sm:p-6 relative">

          {/* Table Header Tabs — Desktop Only */}
          <div className="hidden lg:grid grid-cols-3 items-center mt-10 mb-8 px-16 gap-x-6 text-center">
            <div className="flex justify-center">
              <span className="bg-[#53a3ff] text-white px-6 py-2 rounded-t-2xl font-medium text-sm tracking-widest">
                T a s k
              </span>
            </div>
            <div className="flex justify-center">
              <span className="bg-[#53a3ff] text-white px-6 py-2 rounded-t-2xl font-medium text-sm tracking-widest">
                D e s c r i p t i o n
              </span>
            </div>
            <div className="flex justify-center">
              <span className="bg-[#53a3ff] text-white px-6 py-2 rounded-t-2xl font-medium text-sm tracking-widest">
                P a y m e n t
              </span>
            </div>
          </div>

          {/* Tasks */}
          <div className="space-y-4 lg:-mt-8">
            {tasks.map((task, index) => (
              <div
                key={index}
                className={`rounded-3xl transition-all ${
                  task.highlighted
                    ? "bg-[#53a3ff] text-white shadow-md"
                    : "bg-white border-2 border-gray-200"
                }`}
              >
                {/* ✅ MOBILE VIEW */}
                <div className="flex flex-col gap-3 p-5 lg:hidden">
                  <h3 className="text-lg font-bold">{task.title}</h3>
                  <p className="text-sm opacity-90">{task.description}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl font-bold">{task.price}</span>
                    {task.period && (
                      <span className="text-sm opacity-80">
                        {task.period}
                      </span>
                    )}
                  </div>
                </div>

                {/* ✅ DESKTOP VIEW (UNCHANGED) */}
                <div className="hidden lg:flex items-center px-8 py-6">
                  <div style={{ width: "220px" }} className="flex-shrink-0">
                    <h3 className="text-xl font-bold">{task.title}</h3>
                  </div>

                  <div className="flex-1 px-8">
                    <p className={task.highlighted ? "text-white" : "text-gray-600"}>
                      {task.description}
                    </p>
                  </div>

                  <div
                    className="flex-shrink-0 text-right"
                    style={{ width: "160px" }}
                  >
                    <span className="text-3xl font-bold">{task.price}</span>
                    {task.period && (
                      <span className="text-sm ml-1 opacity-80">
                        {task.period}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
