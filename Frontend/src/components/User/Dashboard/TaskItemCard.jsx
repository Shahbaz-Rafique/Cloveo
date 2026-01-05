import pc from '../../../assets/pc.png';

export default function TaskItemCard({ title, description, price, type }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">
      {/* Title */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">
          <div>
            <img src={pc} alt="" className="w-12 h-12" />
          </div>
        </span>
        <h3 className="font-bold text-gray-900">{title}</h3>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 mb-5 leading-relaxed min-h-[40px]">
        {description}
      </p>

      {/* Price */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-[#53a3ff] font-bold text-lg">
          {price}{" "}
          <span className="text-xs font-normal text-gray-400">per task</span>
        </p>
        <span className="text-xs text-gray-400">{type}</span>
      </div>

      {/* Button */}
      <button
        className="w-full py-3 rounded-full bg-[#53a3ff] text-white font-semibold
                   hover:shadow-lg hover:shadow-[#53a3ff]/40 transition"
      >
        View Tasks
      </button>
    </div>
  );
}
