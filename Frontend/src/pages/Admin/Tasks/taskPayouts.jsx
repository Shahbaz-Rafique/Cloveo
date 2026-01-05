import { Table, Tag, Card, Typography, Statistic, Row, Col } from "antd";
import { DollarSign, Users } from "lucide-react";

const { Title, Text } = Typography;

const payouts = [
  { id: 1, user: "John Doe", amount: 2.5, status: "Paid" },
  { id: 2, user: "Sarah Khan", amount: 1.2, status: "Pending" },
];

export default function TaskPayouts() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Title level={3} className="!mb-1">
          Task Payouts
        </Title>
        <Text type="secondary">
          Review and track payouts generated from this task
        </Text>
      </div>

      {/* Stats */}
      <Row gutter={16}>
        <Col span={12}>
          <Card className="rounded-xl">
            <Statistic
              title="Total Paid"
              value={3.7}
              prefix={<DollarSign size={16} />}
              precision={2}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card className="rounded-xl">
            <Statistic
              title="Total Participants"
              value={payouts.length}
              prefix={<Users size={16} />}
            />
          </Card>
        </Col>
      </Row>

      {/* Table */}
      <Card className="rounded-xl">
        <Table
          rowKey="id"
          dataSource={payouts}
          pagination={{ pageSize: 5 }}
          columns={[
            {
              title: "User",
              dataIndex: "user",
              render: (name) => (
                <span className="font-medium text-gray-800">{name}</span>
              ),
            },
            {
              title: "Amount",
              dataIndex: "amount",
              render: (amt) => <span className="font-semibold">${amt}</span>,
            },
            {
              title: "Status",
              dataIndex: "status",
              render: (status) => (
                <Tag color={status === "Paid" ? "green" : "orange"}>
                  {status}
                </Tag>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
