import { useState } from "react";
import {
  Card,
  Table,
  Tag,
  Button,
  Modal,
  Descriptions,
  Statistic,
  Row,
  Col,
} from "antd";
import {
  DollarOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

const paymentsData = [
  {
    id: 1,
    user: "John Doe",
    email: "john@email.com",
    amount: 2.5,
    method: "PayPal",
    status: "Paid",
    date: "2026-01-02",
    txId: "TXN123456",
  },
  {
    id: 2,
    user: "Sarah Smith",
    email: "sarah@email.com",
    amount: 1.75,
    method: "Payoneer",
    status: "Pending",
    date: "2026-01-03",
    txId: "TXN789012",
  },
];

export default function AdminPayments() {
  const [selectedPayment, setSelectedPayment] = useState(null);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-semibold">Payments</h1>
        <p className="text-gray-500 text-sm md:text-base">
          Manage user payouts and payment history
        </p>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <Statistic
              title="Total Paid"
              value={1250}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <Statistic
              title="Pending Payments"
              value={18}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <Statistic
              title="Failed Payments"
              value={4}
              prefix={<CloseCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Payments Table */}
      <Card>
        <Table
          rowKey="id"
          dataSource={paymentsData}
          pagination={{ pageSize: 6 }}
          scroll={{ x: true }}
          size="middle"
          columns={[
            {
              title: "User",
              dataIndex: "user",
            },
            {
              title: "Amount",
              dataIndex: "amount",
              render: (v) => `$${v.toFixed(2)}`,
            },
            {
              title: "Method",
              dataIndex: "method",
            },
            {
              title: "Status",
              dataIndex: "status",
              render: (s) => (
                <Tag
                  color={
                    s === "Paid"
                      ? "green"
                      : s === "Pending"
                      ? "orange"
                      : "red"
                  }
                >
                  {s}
                </Tag>
              ),
            },
            {
              title: "Date",
              dataIndex: "date",
            },
            {
              title: "Action",
              fixed: "right",
              render: (_, record) => (
                <Button size="small" onClick={() => setSelectedPayment(record)}>
                  View
                </Button>
              ),
            },
          ]}
        />
      </Card>

      {/* Payment Details Modal */}
      <Modal
        open={!!selectedPayment}
        onCancel={() => setSelectedPayment(null)}
        footer={null}
        title="Payment Details"
        width={600}
        centered
      >
        {selectedPayment && (
          <Descriptions
            bordered
            size="small"
            column={1}
            className="text-sm"
          >
            <Descriptions.Item label="User">
              {selectedPayment.user}
            </Descriptions.Item>
            <Descriptions.Item label="Email">
              {selectedPayment.email}
            </Descriptions.Item>
            <Descriptions.Item label="Amount">
              ${selectedPayment.amount}
            </Descriptions.Item>
            <Descriptions.Item label="Payment Method">
              {selectedPayment.method}
            </Descriptions.Item>
            <Descriptions.Item label="Transaction ID">
              {selectedPayment.txId}
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag
                color={
                  selectedPayment.status === "Paid"
                    ? "green"
                    : selectedPayment.status === "Pending"
                    ? "orange"
                    : "red"
                }
              >
                {selectedPayment.status}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Date">
              {selectedPayment.date}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
