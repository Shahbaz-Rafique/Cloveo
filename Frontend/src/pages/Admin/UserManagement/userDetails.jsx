import { Tabs, Button, Tag, Modal } from "antd";
import {
  UserOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  WalletOutlined,
  ClockCircleOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";
import { useState } from "react";

import Overview from "../../../components/Admin/UserManagement/Overview";
import Tasks from "../../../components/Admin/UserManagement/Tasks";
import Earnings from "../../../components/Admin/UserManagement/Earnings";
import Wallet from "../../../components/Admin/UserManagement/Wallet";
import Activity from "../../../components/Admin/UserManagement/Activity";
import Flags from "../../../components/Admin/UserManagement/Flags";

export default function UserDetails() {
  const { id } = useParams();
  const [suspendOpen, setSuspendOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      {/* HEADER CARD */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              User Profile
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <Tag color="blue" className="!rounded-full px-3">
                ID: {id}
              </Tag>
              <Tag color="green" className="!rounded-full px-3">
                Active
              </Tag>
            </div>
          </div>

          <Button
            danger
            size="large"
            className="!rounded-xl"
            onClick={() => setSuspendOpen(true)}
          >
            Suspend User
          </Button>
        </div>
      </div>

      {/* CONTENT CARD */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-4 lg:p-6">
        <Tabs
          tabBarStyle={{
            marginBottom: 24,
          }}
          tabBarGutter={24}
          items={[
            {
              key: "overview",
              label: (
                <TabLabel
                  icon={<UserOutlined />}
                  text="Overview"
                />
              ),
              children: <Overview />,
            },
            {
              key: "tasks",
              label: (
                <TabLabel
                  icon={<CheckCircleOutlined />}
                  text="Tasks"
                />
              ),
              children: <Tasks />,
            },
            {
              key: "earnings",
              label: (
                <TabLabel
                  icon={<DollarOutlined />}
                  text="Earnings"
                />
              ),
              children: <Earnings />,
            },
            {
              key: "wallet",
              label: (
                <TabLabel
                  icon={<WalletOutlined />}
                  text="Wallet"
                />
              ),
              children: <Wallet />,
            },
            {
              key: "activity",
              label: (
                <TabLabel
                  icon={<ClockCircleOutlined />}
                  text="Activity"
                />
              ),
              children: <Activity />,
            },
            {
              key: "flags",
              label: (
                <TabLabel
                  danger
                  icon={<WarningOutlined />}
                  text="Flags"
                />
              ),
              children: <Flags />,
            },
          ]}
        />
      </div>

      {/* SUSPEND MODAL */}
      <Modal
        open={suspendOpen}
        onCancel={() => setSuspendOpen(false)}
        onOk={() => setSuspendOpen(false)}
        okText="Suspend User"
        okButtonProps={{ danger: true }}
        centered
        title={
          <div className="flex items-center gap-2 text-red-600">
            <WarningOutlined />
            Suspend User
          </div>
        }
      >
        <p className="text-gray-700">
          This action will immediately block:
        </p>
        <ul className="mt-3 list-disc list-inside text-sm text-gray-600 space-y-1">
          <li>Task participation</li>
          <li>Withdrawals</li>
          <li>Account access</li>
        </ul>
      </Modal>
    </div>
  );
}

/* ---------------- TAB LABEL ---------------- */

function TabLabel({ icon, text, danger }) {
  return (
    <div
      className={`
        flex items-center gap-2
        px-4 py-2
        rounded-full
        text-sm font-medium
        transition
        ${
          danger
            ? "text-red-600"
            : "text-gray-700"
        }
      `}
    >
      {icon}
      {text}
    </div>
  );
}
