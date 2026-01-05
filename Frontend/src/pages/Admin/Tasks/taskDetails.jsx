import {
  Card,
  Descriptions,
  Tag,
  Statistic,
  Row,
  Col,
  Button,
  Spin,
} from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import taskService from "../../../services/taskService";

const CATEGORY_LABELS = {
  post_creation: "Post Creation",
  commenting: "Commenting",
  upvoting: "Upvoting",
  voting: "Voting / Review",
  moderation: "Moderation",
};

const STATUS_COLORS = {
  active: "green",
  paused: "orange",
  completed: "gray",
};

export default function TaskDetails() {
  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await taskService.getTaskById(id);
      setTask(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  if (loading || !task) {
    return (
      <div className="flex justify-center py-20">
        <Spin size="large" />
      </div>
    );
  }

  const votingRules = task.votingRules || {};

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            Task #{task._id.slice(-6)}
          </h1>
          <p className="text-sm text-gray-500">
            Template: {task.template}
          </p>
        </div>
      </div>

      <Row gutter={[12, 12]}>
        <Col xs={24} sm={12} md={6}>
          <Card className="rounded-2xl">
            <Statistic
              title="Total Submissions"
              value={task.stats?.total || 0}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card className="rounded-2xl">
            <Statistic
              title="Approved"
              value={task.stats?.approved || 0}
              valueStyle={{ color: "#16a34a" }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card className="rounded-2xl">
            <Statistic
              title="Rejected"
              value={task.stats?.rejected || 0}
              valueStyle={{ color: "#dc2626" }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card className="rounded-2xl">
            <Statistic
              title="Reward"
              value={`$${Number(task.reward).toFixed(2)}`}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Task Information" className="rounded-2xl">
        <Descriptions
          bordered
          column={{ xs: 1, sm: 1, md: 2 }}
          size="middle"
        >
          <Descriptions.Item label="Title">
            {task.title}
          </Descriptions.Item>

          <Descriptions.Item label="Category">
            <Tag color="blue">
              {CATEGORY_LABELS[task.category]}
            </Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Status">
            <Tag color={STATUS_COLORS[task.status]}>
              {task.status}
            </Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Reward">
            ${task.reward} per submission
          </Descriptions.Item>

          <Descriptions.Item label="Quantity">
            {task.quantity}
          </Descriptions.Item>

          <Descriptions.Item label="Auto Pipeline">
            <Tag color={task.autoPipeline ? "green" : "default"}>
              {task.autoPipeline ? "Enabled" : "Disabled"}
            </Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Min Subreddit Members">
            {task.minSubredditMembers || 0}
          </Descriptions.Item>

          <Descriptions.Item label="Created At">
            {new Date(task.createdAt).toLocaleDateString()}
          </Descriptions.Item>

          {task.topics?.length > 0 && (
            <Descriptions.Item label="Topics" span={2}>
              <div className="flex flex-wrap gap-2">
                {task.topics.map((t, i) => (
                  <Tag key={i}>
                    {t.name} ({t.requiredCount})
                  </Tag>
                ))}
              </div>
            </Descriptions.Item>
          )}

          {task.examples?.length > 0 && (
            <Descriptions.Item label="Examples" span={2}>
              <ul className="list-disc pl-4 space-y-1">
                {task.examples.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </Descriptions.Item>
          )}
        </Descriptions>
      </Card>

      {(task.category === "voting" || task.autoPipeline) && (
        <Card title="Voting Rules" className="rounded-2xl">
          <Descriptions
            bordered
            column={{ xs: 1, sm: 1, md: 2 }}
          >
            <Descriptions.Item label="Total Votes Required">
              {votingRules.totalVotesRequired}
            </Descriptions.Item>

            <Descriptions.Item label="Min Engaging Votes">
              {votingRules.minEngagingVotes}
            </Descriptions.Item>

            <Descriptions.Item label="Min Very Engaging Votes">
              {votingRules.minVeryEngagingVotes}
            </Descriptions.Item>

            <Descriptions.Item label="Reject If Not Engaging Votes">
              {votingRules.rejectIfNotEngagingVotes}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      )}
    </div>
  );
}
