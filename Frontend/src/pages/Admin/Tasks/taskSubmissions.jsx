import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  Card,
  Avatar,
  Typography,
  message,
} from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import taskService from "../../../services/taskService";

const { Title, Text } = Typography;

export default function TaskSubmissions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const CATEGORY_LABELS = {
    post_creation: "Post Creation",
    voting: "Voting / Review",
    commenting: "Commenting",
    upvoting: "Upvoting",
    moderation: "Moderation",
  };

  const fetchSubmissions = async (page = 1) => {
    try {
      setLoading(true);
      const res = await taskService.getSubmissions({
        page,
        limit: pagination.pageSize,
      });

      console.log(res.data.data);

      setData(res.data.data);
      setPagination((prev) => ({
        ...prev,
        current: page,
        total: res.data.pagination.total,
      }));
    } catch (err) {
      message.error("Failed to load submissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleView = async (id) => {
    try {
      await taskService.approveSubmission(id);
      message.success("Submission approved");
      fetchSubmissions(pagination.current);
    } catch {
      message.error("Approval failed");
    }
  };

  const handleApprove = async (id) => {
    try {
      await taskService.approveSubmission(id);
      message.success("Submission approved");
      fetchSubmissions(pagination.current);
    } catch {
      message.error("Approval failed");
    }
  };

  const handleReject = async (id) => {
    try {
      await taskService.rejectSubmission(id);
      message.success("Submission rejected");
      fetchSubmissions(pagination.current);
    } catch {
      message.error("Rejection failed");
    }
  };

  return (
    <Card className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-4">
        <Title level={3} className="!mb-0">
          Task Submissions
        </Title>
        <Text type="secondary">Review and moderate user submissions</Text>
      </div>

      {/* Table */}
      <Table
        rowKey="_id"
        loading={loading}
        dataSource={data}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          onChange: fetchSubmissions,
        }}
        scroll={{ x: true }}
        columns={[
          {
            title: "User",
            render: (_, record) => (
              <Space>
                <Avatar>{record.user?.name?.[0] || "U"}</Avatar>
                <div>
                  <div className="font-medium">{record.userId?.name}</div>
                  <div className="text-xs text-gray-500">
                    {record.userId?.email}
                  </div>
                </div>
              </Space>
            ),
          },
          {
            title: "Task",
            render: (_, record) => (
              <div>
                <div className="font-medium">{record.taskId?.title}</div>
                <div className="text-xs text-gray-500">
                  {CATEGORY_LABELS[record.taskId?.category]}
                </div>
              </div>
            ),
            responsive: ["md"],
          },
          {
            title: "Status",
            dataIndex: "status",
            render: (status) => (
              <Tag
                color={
                  status === "pending"
                    ? "orange"
                    : status === "approved"
                    ? "green"
                    : "red"
                }
              >
                {status.toUpperCase()}
              </Tag>
            ),
          },
          {
            title: "Actions",
            render: (_, record) => (
              <Space direction="vertical" className="md:flex-row">
                <Button
                  size="small"
                  icon={<CheckCircleOutlined />}
                  block
                  disabled={record.status !== "pending"}
                  onClick={() => handleView(record._id)}
                >
                  View
                </Button>
                <Button
                  type="primary"
                  size="small"
                  icon={<CheckCircleOutlined />}
                  block
                  disabled={record.status !== "pending"}
                  onClick={() => handleApprove(record._id)}
                >
                  Approve
                </Button>
                <Button
                  danger
                  size="small"
                  icon={<CloseCircleOutlined />}
                  block
                  disabled={record.status !== "pending"}
                  onClick={() => handleReject(record._id)}
                >
                  Reject
                </Button>
              </Space>
            ),
          },
        ]}
      />
    </Card>
  );
}
