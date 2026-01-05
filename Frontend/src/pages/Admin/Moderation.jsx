import { useState } from "react";
import {
  Table,
  Tag,
  Button,
  Space,
  Modal,
  Input,
  Select,
  Card,
} from "antd";
import {
  Eye,
  CheckCircle,
  XCircle,
  Flag,
} from "lucide-react";

const { TextArea } = Input;

const data = [
  {
    id: 1,
    user: "John Doe",
    task: "Post AI Tool on r/startups",
    content: "Posted the tool with explanation and link.",
    status: "Pending",
  },
];

export default function AdminModeration() {
  const [modalType, setModalType] = useState(null);
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState("");

  const openModal = (type, record) => {
    setModalType(type);
    setSelected(record);
  };

  const closeModal = () => {
    setModalType(null);
    setSelected(null);
    setNotes("");
  };

  const handleAction = (action) => {
    console.log(action, selected, notes);
    closeModal();
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
          Moderation Queue
        </h1>
        <p className="text-sm text-gray-500">
          Review, approve, reject, or flag user submissions
        </p>
      </div>

      {/* Table */}
      <Card className="rounded-2xl">
        <Table
          rowKey="id"
          dataSource={data}
          pagination={false}
          scroll={{ x: true }}
          columns={[
            {
              title: "User",
              dataIndex: "user",
            },
            {
              title: "Task",
              dataIndex: "task",
            },
            {
              title: "Status",
              dataIndex: "status",
              render: (s) => (
                <Tag color={s === "Pending" ? "orange" : "green"}>
                  {s}
                </Tag>
              ),
            },
            {
              title: "Actions",
              fixed: "right",
              render: (_, record) => (
                <Space
                  size="small"
                  className="flex flex-wrap md:flex-nowrap"
                >
                  <Button
                    icon={<Eye size={16} />}
                    onClick={() => openModal("view", record)}
                  />
                  <Button
                    type="primary"
                    icon={<CheckCircle size={16} />}
                    onClick={() => openModal("approve", record)}
                  />
                  <Button
                    danger
                    icon={<XCircle size={16} />}
                    onClick={() => openModal("reject", record)}
                  />
                  <Button
                    icon={<Flag size={16} />}
                    onClick={() => openModal("flag", record)}
                  />
                </Space>
              ),
            },
          ]}
        />
      </Card>

      {/* ================= VIEW MODAL ================= */}
      <Modal
        open={modalType === "view"}
        onCancel={closeModal}
        footer={null}
        width={640}
        centered
      >
        <div className="space-y-4">
          <ModalHeader
            icon={<Eye className="text-blue-600" />}
            title="Submission Preview"
            subtitle="Review submitted content"
          />

          <Card size="small" className="bg-gray-50">
            <p className="text-xs text-gray-500">Task</p>
            <p className="font-medium">{selected?.task}</p>
          </Card>

          <div>
            <p className="text-xs text-gray-500 mb-2">Content</p>
            <div className="bg-gray-100 p-3 md:p-4 rounded-xl text-sm">
              {selected?.content}
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={closeModal}>Close</Button>
          </div>
        </div>
      </Modal>

      {/* ================= APPROVE MODAL ================= */}
      <Modal
        open={modalType === "approve"}
        onCancel={closeModal}
        onOk={() => handleAction("approved")}
        okText="Approve Submission"
        okButtonProps={{ type: "primary" }}
        centered
      >
        <ModalHeader
          icon={<CheckCircle className="text-green-600" />}
          title="Approve Submission"
          subtitle="User will be rewarded after approval"
        />
      </Modal>

      {/* ================= REJECT MODAL ================= */}
      <Modal
        open={modalType === "reject"}
        onCancel={closeModal}
        onOk={() => handleAction("rejected")}
        okText="Reject Submission"
        okButtonProps={{ danger: true }}
        centered
      >
        <div className="space-y-4">
          <ModalHeader
            icon={<XCircle className="text-red-600" />}
            title="Reject Submission"
            subtitle="This will affect user reputation"
          />

          <TextArea
            rows={4}
            placeholder="Reason for rejection"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </Modal>

      {/* ================= FLAG MODAL ================= */}
      <Modal
        open={modalType === "flag"}
        onCancel={closeModal}
        onOk={() => handleAction("flagged")}
        okText="Apply Action"
        centered
      >
        <div className="space-y-4">
          <ModalHeader
            icon={<Flag className="text-orange-600" />}
            title="Flag / Warn User"
            subtitle="Apply moderation action"
          />

          <Select
            size="large"
            className="w-full"
            placeholder="Select action"
            options={[
              { label: "Warning (No penalty)", value: "warning" },
              { label: "Strike (Reputation loss)", value: "strike" },
              { label: "Temporary Ban", value: "ban" },
            ]}
          />

          <TextArea
            rows={3}
            placeholder="Moderator notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}

/* ---------------- HELPER COMPONENT ---------------- */

function ModalHeader({ icon, title, subtitle }) {
  return (
    <div className="flex gap-3 md:gap-4 mb-3 md:mb-4">
      <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gray-100 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-base md:text-lg font-semibold">{title}</h3>
        <p className="text-xs md:text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}
