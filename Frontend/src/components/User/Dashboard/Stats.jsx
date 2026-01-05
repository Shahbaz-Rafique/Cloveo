export default function StatsCard({
  value,
  label,
  highlight = false,
  showWithdraw = false,
}) {
  return (
    <div
      className={`rounded-3xl p-6 ${
        highlight
          ? "bg-[#53a3ff] text-white shadow-lg shadow-blue-500/30"
          : "bg-white shadow-sm"
      }`}
    >
      <div className="text-4xl font-bold mb-1">{value}</div>
      <div
        className={`text-sm ${
          highlight ? "text-blue-50" : "text-gray-500"
        } flex items-center justify-between`}
      >
        <span>{label}</span>
        {showWithdraw && (
          <button className="text-blue-500 text-xs font-semibold hover:underline bg-white px-3 py-1 rounded-full">
            Withdraw
          </button>
        )}
      </div>
    </div>
  );
}
