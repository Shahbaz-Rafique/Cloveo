import { Card, InputNumber, Switch, Row, Col, Typography, Divider } from "antd";
import { ShieldCheck, ThumbsUp } from "lucide-react";

const { Title, Text } = Typography;

export default function TaskVoting() {
  return (
    <Card className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-4">
        <Title level={4} className="!mb-1">
          Voting Rules
        </Title>
        <Text type="secondary">
          Define how submissions are approved through community voting
        </Text>
      </div>

      <Divider className="!my-4" />

      {/* Rules */}
      <Row gutter={[24, 20]}>
        {/* Minimum Votes */}
        <Col span={12}>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ThumbsUp size={16} className="text-gray-500" />
              <Text strong>Minimum Votes Required</Text>
            </div>
            <InputNumber
              min={1}
              className="w-full"
              placeholder="e.g. 10"
            />
            <Text type="secondary" className="text-xs">
              Submission must receive at least this many votes
            </Text>
          </div>
        </Col>

        {/* Approval Threshold */}
        <Col span={12}>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-gray-500" />
              <Text strong>Approval Threshold (%)</Text>
            </div>
            <InputNumber
              min={50}
              max={100}
              className="w-full"
              placeholder="e.g. 70"
            />
            <Text type="secondary" className="text-xs">
              Percentage of positive votes required for approval
            </Text>
          </div>
        </Col>

        {/* Fraud Detection */}
        <Col span={24}>
          <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
            <div>
              <Text strong>Enable Fraud Detection</Text>
              <div className="text-xs text-gray-500">
                Automatically flag suspicious voting behavior
              </div>
            </div>
            <Switch defaultChecked />
          </div>
        </Col>
      </Row>
    </Card>
  );
}
