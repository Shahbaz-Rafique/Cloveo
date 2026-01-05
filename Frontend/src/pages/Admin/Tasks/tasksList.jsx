import { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Button,
  Space,
  Select,
  Input,
  Tooltip,
  Popconfirm,
  message,
} from "antd";
import {
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  PauseCircleOutlined,
  PlayCircleOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import taskService from "../../../services/taskService";

const { Option } = Select;

const CATEGORY_LABELS = {
  post_creation: "Post Creation",
  voting: "Voting / Review",
  commenting: "Commenting",
  upvoting: "Upvoting",
  moderation: "Moderation",
};

export default function AdminTasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  /* ================= FETCH TASKS ================= */
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const params = {
        page,
        limit: 8,
        ...(category !== "all" && { category }),
        ...(status !== "all" && { status }),
        ...(search && { search }),
      };

      const res = await taskService.getTasks(params);

      setTasks(res.data.data);
      setTotal(res.data.meta.total);
    } catch (err) {
      message.error(err || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [category, status, page]);

  /* ================= ACTIONS ================= */
  const handlePause = async (id) => {
    try {
      setActionLoading(id);
      await taskService.pauseTask(id);
      message.success("Task paused");
      fetchTasks();
    } catch (err) {
      message.error(err || "Failed to pause task");
    } finally {
      setActionLoading(null);
    }
  };

  const handleResume = async (id) => {
    try {
      setActionLoading(id);
      await taskService.resumeTask(id);
      message.success("Task resumed");
      fetchTasks();
    } catch (err) {
      message.error(err || "Failed to resume task");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    try {
      setActionLoading(id);
      await taskService.deleteTask(id);
      message.success("Task deleted");
      fetchTasks();
    } catch (err) {
      message.error(err || "Failed to delete task");
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            Tasks
          </h1>
          <p className="text-sm text-gray-500">
            Manage all system-generated tasks created from templates
          </p>
        </div>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/admin/tasks/create")}
        >
          Add New Task
        </Button>
      </div>

      {/* ================= FILTERS ================= */}
      <div className="bg-white border rounded-2xl p-4 flex flex-col md:flex-row gap-3 md:gap-4">
        <Input.Search
          placeholder="Search by task title"
          className="w-full md:max-w-xs"
          allowClear
          onSearch={(value) => {
            setSearch(value);
            setPage(1);
            fetchTasks();
          }}
        />

        <Select
          value={category}
          onChange={(v) => {
            setCategory(v);
            setPage(1);
          }}
          className="w-full md:w-48"
        >
          <Option value="all">All Categories</Option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <Option key={k} value={k}>{v}</Option>
          ))}
        </Select>

        <Select
          value={status}
          onChange={(v) => {
            setStatus(v);
            setPage(1);
          }}
          className="w-full md:w-40"
        >
          <Option value="all">All Status</Option>
          <Option value="active">Active</Option>
          <Option value="paused">Paused</Option>
          <Option value="completed">Completed</Option>
        </Select>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white border rounded-2xl">
        <Table
          rowKey="_id"
          loading={loading}
          dataSource={tasks}
          pagination={{
            current: page,
            pageSize: 8,
            total,
            onChange: setPage,
          }}
          scroll={{ x: true }}
          columns={[
            {
              title: "Task",
              render: (_, record) => (
                <div>
                  <p className="font-medium">{record.title}</p>
                  <p className="text-xs text-gray-500">
                    {record.template}
                  </p>
                </div>
              ),
            },
            {
              title: "Category",
              dataIndex: "category",
              render: (cat) => (
                <Tag color="blue">
                  {CATEGORY_LABELS[cat] || cat}
                </Tag>
              ),
            },
            {
              title: "Reward",
              dataIndex: "reward",
              render: (r) => `$${Number(r).toFixed(2)}`,
            },
            {
              title: "Status",
              dataIndex: "status",
              render: (s) => (
                <Tag color={s === "active" ? "green" : s === "paused" ? "orange" : "gray"}>
                  {s}
                </Tag>
              ),
            },
            {
              title: "Created",
              dataIndex: "createdAt",
              render: (d) => new Date(d).toLocaleDateString(),
            },
            {
              title: "Actions",
              render: (_, record) => (
                <Space>
                  <Tooltip title="View">
                    <Button
                      type="text"
                      icon={<EyeOutlined />}
                      onClick={() => navigate(`/admin/tasks/${record._id}`)}
                    />
                  </Tooltip>

                  <Tooltip title="Edit">
                    <Button
                      type="text"
                      icon={<EditOutlined />}
                      onClick={() =>
                        navigate(`/admin/tasks/${record._id}/edit`)
                      }
                    />
                  </Tooltip>

                  {record.status === "active" ? (
                    <Tooltip title="Pause">
                      <Button
                        type="text"
                        danger
                        loading={actionLoading === record._id}
                        icon={<PauseCircleOutlined />}
                        onClick={() => handlePause(record._id)}
                      />
                    </Tooltip>
                  ) : (
                    <Tooltip title="Resume">
                      <Button
                        type="text"
                        loading={actionLoading === record._id}
                        icon={<PlayCircleOutlined />}
                        onClick={() => handleResume(record._id)}
                      />
                    </Tooltip>
                  )}

                  <Popconfirm
                    title="Delete this task?"
                    onConfirm={() => handleDelete(record._id)}
                  >
                    <Tooltip title="Delete">
                      <Button
                        type="text"
                        danger
                        loading={actionLoading === record._id}
                        icon={<DeleteOutlined />}
                      />
                    </Tooltip>
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
