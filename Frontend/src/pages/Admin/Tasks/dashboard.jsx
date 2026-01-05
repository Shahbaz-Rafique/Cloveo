import { Card, Col, Row, Statistic } from "antd";

export default function Dashboard() {
  return (
    <Row gutter={16}>
      <Col span={6}>
        <Card>
          <Statistic title="Total Tasks" value={128} />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic title="Active Tasks" value={76} valueStyle={{ color: "#52c41a" }} />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic title="Paused Tasks" value={12} />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic title="Completed Tasks" value={40} />
        </Card>
      </Col>
    </Row>
  );
}
