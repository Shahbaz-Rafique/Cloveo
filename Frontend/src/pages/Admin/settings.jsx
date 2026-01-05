import {
  Card,
  Form,
  Input,
  Button,
  Switch,
  Divider,
  List,
  Tag,
  Modal,
} from "antd";
import { useState } from "react";

export default function AdminSettings() {
  const [logoutModal, setLogoutModal] = useState(false);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Account & Security</h1>
        <p className="text-gray-500">
          Manage your login credentials and security preferences
        </p>
      </div>

      {/* CHANGE PASSWORD */}
      <Card title="Change Password">
        <Form layout="vertical">
          <Form.Item label="Current Password" required>
            <Input.Password />
          </Form.Item>

          <Form.Item label="New Password" required>
            <Input.Password />
          </Form.Item>

          <Form.Item label="Confirm New Password" required>
            <Input.Password />
          </Form.Item>

          <Button type="primary">Update Password</Button>
        </Form>
      </Card>

      {/* 2FA */}
      <Card title="Two-Factor Authentication">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Enable 2FA</p>
            <p className="text-gray-500 text-sm">
              Protect your account with an extra security layer
            </p>
          </div>
          <Switch defaultChecked />
        </div>
      </Card>

      {/* ACTIVE SESSIONS */}
      <Card title="Active Sessions">
        <List
          dataSource={[
            {
              device: "Chrome on Windows",
              location: "Pakistan",
              active: true,
            },
            {
              device: "Safari on iPhone",
              location: "USA",
              active: false,
            },
          ]}
          renderItem={(item) => (
            <List.Item
              actions={[
                item.active ? (
                  <Tag color="green">Current</Tag>
                ) : (
                  <Button danger size="small">
                    Logout
                  </Button>
                ),
              ]}
            >
              <div>
                <p className="font-medium">{item.device}</p>
                <p className="text-xs text-gray-500">{item.location}</p>
              </div>
            </List.Item>
          )}
        />
      </Card>

      {/* SECURITY ACTIONS */}
      <Card title="Security Actions">
        <Button danger onClick={() => setLogoutModal(true)}>
          Logout from all devices
        </Button>
      </Card>

      {/* CONFIRM MODAL */}
      <Modal
        title="Confirm Logout"
        open={logoutModal}
        onCancel={() => setLogoutModal(false)}
        onOk={() => setLogoutModal(false)}
        okText="Confirm"
        okButtonProps={{ danger: true }}
      >
        <p>Are you sure you want to logout from all active sessions?</p>
      </Modal>
    </div>
  );
}
