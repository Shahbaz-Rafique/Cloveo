import { Card, Button, InputNumber, Divider, Alert } from "antd";

export default function Wallet() {
  return (
    <div className="space-y-6">
      {/* CURRENT BALANCE */}
      <Card className="!rounded-2xl !border-gray-200">
        <p className="text-sm text-gray-500">Current Wallet Balance</p>
        <p className="text-3xl font-semibold text-gray-900 mt-1">
          $240.50
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Last updated 2 hours ago
        </p>
      </Card>

      {/* WALLET ACTIONS */}
      <Card
        title={<span className="font-semibold">Wallet Controls</span>}
        className="!rounded-2xl !border-gray-200"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ADD BALANCE */}
          <div className="bg-green-50 rounded-xl p-5 border border-green-100">
            <h3 className="font-semibold text-green-700">
              Add Balance
            </h3>
            <p className="text-sm text-green-600 mb-4">
              Credit user wallet manually
            </p>

            <InputNumber
              placeholder="Enter amount"
              className="w-full"
              min={0}
              prefix="$"
            />

            <Button
              type="primary"
              className="mt-4 w-full !bg-green-600 hover:!bg-green-700"
            >
              Add Funds
            </Button>
          </div>

          {/* DEDUCT BALANCE */}
          <div className="bg-red-50 rounded-xl p-5 border border-red-100">
            <h3 className="font-semibold text-red-700">
              Deduct Balance
            </h3>
            <p className="text-sm text-red-600 mb-4">
              Remove funds due to penalties or corrections
            </p>

            <InputNumber
              placeholder="Enter amount"
              className="w-full"
              min={0}
              prefix="$"
            />

            <Button
              danger
              className="mt-4 w-full"
            >
              Deduct Funds
            </Button>
          </div>
        </div>

        <Divider className="!my-6" />

        {/* WARNING */}
        <Alert
          type="warning"
          showIcon
          message="Admin Action Warning"
          description="Wallet changes are permanent and will be logged. Please verify the amount before confirming."
        />
      </Card>
    </div>
  );
}
