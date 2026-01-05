import { Card, Tag, Divider } from "antd";

export default function Overview() {
  return (
    <Card className="!rounded-2xl !border-gray-200">
      <div className="flex flex-col md:flex-row gap-6">
        {/* LEFT – PROFILE */}
        <div className="flex items-center gap-4 w-full md:w-1/3">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="User"
              className="w-[72px] h-[72px] rounded-full object-cover bg-white p-1"
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              John Doe
            </h2>
            <p className="text-sm text-gray-500">
              john@gmail.com
            </p>

            <div className="flex gap-2 mt-2">
              <Tag color="green">Active</Tag>
              <Tag color="blue">User</Tag>
            </div>
          </div>
        </div>

        {/* RIGHT – DETAILS */}
        <div className="flex-1 grid grid-cols-2 gap-4 text-sm">
          <InfoItem label="Joined On" value="Dec 1, 2025" />
          <InfoItem label="Reputation Score" value="82 / 100" />
          <InfoItem label="Total Tasks" value="180" />
          <InfoItem label="Warnings" value="2" danger />
        </div>
      </div>

      <Divider className="!my-6" />

      {/* FOOTER STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <Stat label="Approved Tasks" value="165" />
        <Stat label="Rejected Tasks" value="15" />
        <Stat label="Total Earnings" value="$240.50" />
        <Stat label="Pending Balance" value="$15.00" />
      </div>
    </Card>
  );
}

/* ------------------ HELPERS ------------------ */

function InfoItem({ label, value, danger }) {
  return (
    <div>
      <p className="text-gray-500 text-xs">{label}</p>
      <p
        className={`font-semibold ${
          danger ? "text-red-600" : "text-gray-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-lg font-semibold text-gray-900 mt-1">
        {value}
      </p>
    </div>
  );
}
