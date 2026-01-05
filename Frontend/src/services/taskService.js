import api from "./apiClient";

const taskService = {
  createTask: (data) => api.post("/tasks", data),

  getTasks: async (params = {}) => {
    const response = await api.get("/tasks", { params });
    return response;
  },

  getTaskById: (id) => api.get(`/tasks/${id}`),

  updateTask: (id, data) => {
    return api.patch(`/tasks/${id}`, data);
  },

  pauseTask: (id) => {
    return api.patch(`/tasks/${id}/pause`);
  },

  resumeTask: (id) => {
    return api.patch(`/tasks/${id}/activate`);
  },

  deleteTask: (id) => {
    return api.delete(`/tasks/${id}`);
  },

  searchSubreddits: async (params) => {
    const response = await api.get("/subreddit/search", { params });
    return response.data;
  },

  saveSubreddits: async (subreddits) => {
    const response = await api.post("/subreddit/save", { subreddits });
    return response.data;
  },

  getSavedSubreddits: (params = {}) => api.get("/subreddit", { params }),

  deleteSubreddit: (id) => api.delete(`/subreddit/${id}`),

  bulkDeleteSubreddits: (ids) => api.post("/subreddit/bulk-delete", { ids }),

  submitPostCreationTask(payload) {
    return api.post("/taskSubmission/post-creation", payload);
  },

  getSubmissions: (params) => api.get("/taskSubmission/getAllSubmissions", { params }),

  approveSubmission: (id) => api.patch(`/taskSubmission/${id}/approve`),

  rejectSubmission: (id) => api.patch(`/taskSubmission/${id}/reject`),
};

export default taskService;
