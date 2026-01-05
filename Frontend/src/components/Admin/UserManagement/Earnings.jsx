import { Card, Statistic, Row, Col } from "antd";

export default function Earnings() {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic title="Total Earned" value={124.5} prefix="$" />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic title="Withdrawn" value={80} prefix="$" />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic title="Pending" value={44.5} prefix="$" />
        </Card>
      </Col>
    </Row>
  );
}
