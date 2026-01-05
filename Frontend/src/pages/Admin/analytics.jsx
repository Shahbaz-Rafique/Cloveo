import {
  Card,
  Row,
  Col,
  Statistic,
  Progress,
  Table,
  Tag,
} from "antd";
import {
  UserOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  FireOutlined,
} from "@ant-design/icons";

export default function AdminAnalytics() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-semibold">Analytics</h1>
        <p className="text-gray-500 text-sm md:text-base">
          Platform performance, task quality, and user behavior
        </p>
      </div>

      {/* KPI Row */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Total Users" value={1240} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Active Tasks" value={86} prefix={<FireOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Completion Rate"
              value={78}
              suffix="%"
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Total Paid" value={3245} prefix={<DollarOutlined />} />
          </Card>
        </Col>
      </Row>

      {/* Task Performance */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Task Completion Quality">
            <div className="space-y-3">
              <div>
                <p className="text-sm">Post Creation</p>
                <Progress percent={82} />
              </div>
              <div>
                <p className="text-sm">Comment Tasks</p>
                <Progress percent={74} />
              </div>
              <div>
                <p className="text-sm">Moderation Tasks</p>
                <Progress percent={91} />
              </div>
              <div>
                <p className="text-sm">Voting Tasks</p>
                <Progress percent={88} />
              </div>
              <div>
                <p className="text-sm">Engagement Tasks</p>
                <Progress percent={69} status="exception" />
              </div>
            </div>
          </Card>
        </Col>

        {/* Moderation Health */}
        <Col xs={24} lg={12}>
          <Card title="Moderation Health">
            <div className="space-y-4">
              <Statistic title="Pending Reviews" value={34} />
              <Statistic title="Rejected Submissions" value={112} />
              <Statistic title="Flagged for Fraud" value={9} />
              <Progress percent={93} status="success" />
              <p className="text-gray-500 text-sm">
                Overall platform quality score
              </p>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Voting & Fraud */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Voting Integrity">
            <Statistic title="Average Votes per Task" value={18} />
            <Statistic title="Approval Threshold Met" value="86%" />
            <Statistic title="Vote Conflicts" value={21} />
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Fraud Signals">
            <div className="flex flex-wrap gap-2">
              <Tag color="red">Duplicate Accounts</Tag>
              <Tag color="orange">Vote Manipulation</Tag>
              <Tag color="gold">Low Effort Spam</Tag>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Top Tasks */}
      <Card title="Top Performing Tasks">
        <Table
          pagination={false}
          scroll={{ x: true }}
          dataSource={[
            {
              id: 1,
              title: "Post AI Tool on r/startups",
              completion: "92%",
              earnings: "$42",
              status: "High Quality",
            },
            {
              id: 2,
              title: "Funny Meme on r/funny",
              completion: "88%",
              earnings: "$35",
              status: "Good",
            },
          ]}
          rowKey="id"
          columns={[
            { title: "Task", dataIndex: "title" },
            { title: "Completion", dataIndex: "completion" },
            { title: "Earnings", dataIndex: "earnings" },
            {
              title: "Quality",
              dataIndex: "status",
              render: (s) => (
                <Tag color={s === "High Quality" ? "green" : "blue"}>
                  {s}
                </Tag>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
