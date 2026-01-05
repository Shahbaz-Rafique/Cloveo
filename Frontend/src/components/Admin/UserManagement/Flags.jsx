import { useState } from "react";
import {
  Card,
  List,
  Tag,
  Button,
  Modal,
  Input,
  Select,
  Space,
  Empty,
} from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";

const initialFlags = [
  {
    id: 1,
    reason: "Suspicious voting pattern",
    level: "Warning",
  },
];

export default function Flags() {
  const [flags, setFlags] = useState(initialFlags);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [level, setLevel] = useState("Warning");

  const addWarning = () => {
    if (!reason) return;

    setFlags([
      ...flags,
      {
        id: Date.now(),
        reason,
        level,
      },
    ]);

    setReason("");
    setLevel("Warning");
    setOpen(false);
  };

  const levelColor = {
    Warning: "orange",
    Strike: "red",
    "Ban Risk": "volcano",
  };

  return (
    <Card
      title="User Flags & Warnings"
      className="!rounded-2xl !border-gray-200"
      extra={
        <Button danger onClick={() => setOpen(true)}>
          Add Warning
        </Button>
      }
    >
      {flags.length === 0 ? (
        <Empty description="No warnings issued" />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={flags}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                avatar={
                  <ExclamationCircleOutlined
                    className="text-orange-500 text-lg"
                  />
                }
                title={item.reason}
                description="Issued by admin"
              />
              <Tag color={levelColor[item.level]}>
                {item.level}
              </Tag>
            </List.Item>
          )}
        />
      )}

      {/* ADD WARNING MODAL */}
      <Modal
        title="Issue User Warning"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={addWarning}
        okText="Issue Warning"
        okButtonProps={{ danger: true }}
      >
        <Space direction="vertical" className="w-full">
          <Input.TextArea
            rows={3}
            placeholder="Enter reason for warning"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <Select
            value={level}
            onChange={setLevel}
            className="w-full"
            options={[
              { value: "Warning", label: "Warning" },
              { value: "Strike", label: "Strike" },
              { value: "Ban Risk", label: "Ban Risk" },
            ]}
          />
        </Space>
      </Modal>
    </Card>
  );
}
