import { List } from "antd";

const logs = [
  "Logged in from Pakistan",
  "Completed voting task",
  "Changed password",
];

export default function Activity() {
  return (
    <List
      bordered
      dataSource={logs}
      renderItem={(item) => <List.Item>{item}</List.Item>}
    />
  );
}
