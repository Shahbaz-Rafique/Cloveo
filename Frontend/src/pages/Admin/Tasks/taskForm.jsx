import {
  Card,
  Input,
  InputNumber,
  Button,
  Select,
  Divider,
  Form,
  Switch,
  Typography,
  message,
  Spin,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import taskService from "../../../services/taskService";

const { Title, Text } = Typography;

/* ---------------- CONSTANTS ---------------- */

const CATEGORY_OPTIONS = [
  { label: "Post Creation", value: "post_creation" },
  { label: "Commenting", value: "commenting" },
  { label: "Upvoting", value: "upvoting" },
  { label: "Voting / Review", value: "voting" },
  { label: "Moderation", value: "moderation" },
];

const TEMPLATE_MAP = {
  post_creation: [
    { label: "Reddit Post", value: "reddit_post" },
    { label: "X (Twitter) Post", value: "twitter_post" },
  ],
  commenting: [{ label: "Reddit Comment", value: "reddit_comment" }],
  upvoting: [{ label: "Reddit Upvote", value: "reddit_upvote" }],
  voting: [
    { label: "Approve / Reject", value: "approve_reject" },
    { label: "Quality Review", value: "quality_review" },
  ],
  moderation: [
    { label: "Flag Content", value: "flag" },
    { label: "Issue Warning", value: "warning" },
  ],
};

/* ---------------- COMPONENT ---------------- */

export default function TaskForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { taskId } = useParams();

  const isEditMode = !!taskId;

  const [category, setCategory] = useState(null);
  const [autoPipeline, setAutoPipeline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  /* ---------------- FETCH TASK (EDIT MODE) ---------------- */

  useEffect(() => {
    if (!isEditMode) return;

    const fetchTask = async () => {
      try {
        setFetching(true);
        const res = await taskService.getTaskById(taskId);
        const task = res.data.data;

        setCategory(task.category);
        setAutoPipeline(task.autoPipeline);

        form.setFieldsValue({
          ...task,
          examples: task.examples?.join("\n"),
        });
      } catch (err) {
        message.error("Failed to load task");
        navigate(-1);
      } finally {
        setFetching(false);
      }
    };

    fetchTask();
  }, [taskId]);

  /* ---------------- SUBMIT ---------------- */

  const onFinish = async (values) => {
    try {
      setLoading(true);

      const payload = {
        ...values,
        category,
        autoPipeline,
        examples: values.examples
          ? values.examples.split("\n").filter(Boolean)
          : [],
      };

      if (isEditMode) {
        await taskService.updateTask(taskId, payload);
        message.success("Task updated successfully");
        navigate(-1);
      } else {
        await taskService.createTask(payload);
        message.success("Task created successfully");
        form.resetFields();
        setCategory(null);
        setAutoPipeline(false);
      }
    } catch (err) {
      message.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex justify-center py-20">
        <Spin size="large" />
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="flex justify-center px-8 py-10">
      <Card className="w-full max-w-6xl shadow-md">
        <Title level={3}>
          {isEditMode ? "Update Task" : "Create New Task"}
        </Title>

        <Divider />

        <Form form={form} layout="vertical" onFinish={onFinish} size="large">
          {/* -------- TASK INFO -------- */}
          <Title level={5}>Task Information</Title>

          <Form.Item label="Task Title" name="title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Task Instructions"
            name="description"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item label="Examples (one per line)" name="examples">
            <Input.TextArea rows={4} />
          </Form.Item>

          {/* -------- TOPICS -------- */}
          {(category === "post_creation" || category === "commenting") && (
            <>
              <Divider />
              <Title level={5}>Topics</Title>

              <Form.List name="topics">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name }) => (
                      <div
                        key={key}
                        className="grid grid-cols-12 gap-3 items-center"
                      >
                        <Form.Item
                          className="col-span-7"
                          name={[name, "name"]}
                          rules={[{ required: true }]}
                        >
                          <Input placeholder="Topic name" />
                        </Form.Item>

                        <Form.Item
                          className="col-span-4"
                          name={[name, "requiredCount"]}
                          rules={[{ required: true }]}
                        >
                          <InputNumber min={1} className="w-full" />
                        </Form.Item>

                        <Button
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => remove(name)}
                        />
                      </div>
                    ))}

                    <Button
                      type="dashed"
                      icon={<PlusOutlined />}
                      onClick={() => add({ name: "", requiredCount: 1 })}
                      block
                    >
                      Add Topic
                    </Button>
                  </>
                )}
              </Form.List>
            </>
          )}

          <Divider />

          {/* -------- CONFIG -------- */}
          <Title level={5}>Configuration</Title>

          <Form.Item
            label="Category"
            name="category"
            rules={[{ required: true }]}
          >
            <Select
              options={CATEGORY_OPTIONS}
              onChange={setCategory}
              disabled={isEditMode}
            />
          </Form.Item>

          {category && (
            <Form.Item
              label="Task Template"
              name="template"
              rules={[{ required: true }]}
            >
              <Select options={TEMPLATE_MAP[category]} />
            </Form.Item>
          )}

          <Form.Item
            label="Minimum Subreddit Members"
            name="minSubredditMembers"
          >
            <InputNumber min={0} className="w-full" />
          </Form.Item>

          <Form.Item
            label="Enable Auto Pipeline (Create → Vote → Publish)"
            name="autoPipeline"
            valuePropName="checked"
          >
            <Switch onChange={setAutoPipeline} />
          </Form.Item>

          <Divider />

          {/* -------- REWARDS -------- */}
          <Title level={5}>Rewards & Volume</Title>

          <Form.Item
            label="Reward per submission ($)"
            name="reward"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} step={0.1} className="w-full" />
          </Form.Item>

          <Form.Item
            label="Total submissions required"
            name="quantity"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} className="w-full" />
          </Form.Item>

          {/* -------- VOTING RULES -------- */}
          {(category === "voting" || autoPipeline) && (
            <>
              <Divider />
              <Title level={5}>Voting Rules</Title>

              <Form.Item
                label="Total Votes Required"
                name={["votingRules", "totalVotesRequired"]}
                rules={[{ required: true }]}
              >
                <InputNumber min={1} className="w-full" />
              </Form.Item>

              <Form.Item
                label="Minimum Engaging Votes"
                name={["votingRules", "minEngagingVotes"]}
                rules={[{ required: true }]}
              >
                <InputNumber min={0} className="w-full" />
              </Form.Item>

              <Form.Item
                label="Minimum Very Engaging Votes"
                name={["votingRules", "minVeryEngagingVotes"]}
                rules={[{ required: true }]}
              >
                <InputNumber min={0} className="w-full" />
              </Form.Item>

              <Form.Item
                label="Reject If Not Engaging Votes"
                name={["votingRules", "rejectIfNotEngagingVotes"]}
                rules={[{ required: true }]}
              >
                <InputNumber min={0} className="w-full" />
              </Form.Item>
            </>
          )}

          <Divider />

          <div className="flex justify-end gap-3">
            <Button onClick={() => navigate(-1)}>Cancel</Button>
            <Button type="primary" htmlType="submit" loading={loading}>
              {isEditMode ? "Update Task" : "Create Task"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
