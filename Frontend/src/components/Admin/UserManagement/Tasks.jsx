import { Table, Tag } from "antd";

const tasks = [
  { id: 1, title: "Post Creation", status: "Approved", pay: 5 },
  { id: 2, title: "Voting Task", status: "Rejected", pay: 0 },
];

export default function Tasks() {
  return (
    <Table
      dataSource={tasks}
      rowKey="id"
      columns={[
        { title: "Task", dataIndex: "title" },
        {
          title: "Status",
          dataIndex: "status",
          render: (s) => (
            <Tag color={s === "Approved" ? "green" : "red"}>{s}</Tag>
          ),
        },
        { title: "Pay", dataIndex: "pay", render: (v) => `$${v}` },
      ]}
    />
  );
}
