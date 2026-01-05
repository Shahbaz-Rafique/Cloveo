import { Table, Tag, Button, Input } from "antd";
import { useNavigate } from "react-router-dom";

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@gmail.com",
    role: "User",
    status: "Active",
    balance: 42.5,
    joined: "2025-12-01",
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah@gmail.com",
    role: "User",
    status: "Suspended",
    balance: 12.2,
    joined: "2025-11-20",
  },
];

export default function UsersList() {
  const navigate = useNavigate();

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      fixed: "left",
    },
    {
      title: "Email",
      dataIndex: "email",
      responsive: ["md"], // hide on mobile
    },
    {
      title: "Role",
      dataIndex: "role",
      responsive: ["sm"],
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <Tag color={status === "Active" ? "green" : "red"}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Balance",
      dataIndex: "balance",
      render: (v) => `$${v}`,
      responsive: ["md"],
    },
    {
      title: "Joined",
      dataIndex: "joined",
      responsive: ["lg"],
    },
    {
      title: "Action",
      fixed: "right",
      render: (_, record) => (
        <Button
          size="small"
          onClick={() => navigate(`/admin/users/${record.id}`)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-xl md:text-2xl font-bold mb-4">
        Users
      </h1>

      {/* Search */}
      <Input.Search
        placeholder="Search users..."
        className="mb-4 w-full md:max-w-sm"
        allowClear
      />

      {/* Table */}
      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        scroll={{ x: true }}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
