export default function Stats() {
  const stats = [
    { value: "98%", label: "Task Approval Rate" },
    { value: "50K+", label: "Active Earners" },
    { value: "$2M+", label: "Total Payouts" },
    { value: "30+", label: "Task Categories" },
  ];

  return (
    <section className="-mt-16 py-16 px-4 sm:px-6 lg:px-8 bg-white mt-5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {stats.map((stat, index) => (
            <>
              <div key={index} className="text-center">
                <p
                  className={`text-5xl md:text-6xl font-bold mb-1 ${
                    stat.label === "Total Payouts"
                      ? "text-black"
                      : "text-gray-300"
                  }`}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 font-medium">
                  {stat.label}
                </p>
              </div>
              {index < stats.length - 1 && (
                <div className="text-4xl text-gray-200 font-light hidden md:block">
                  /
                </div>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  );
}
