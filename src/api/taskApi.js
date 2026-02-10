import api from "./axios";
const userId = localStorage.getItem("userId");
// GET
export const getTasks = (userId) =>
    api.get(`/tasks/user/${userId}`);


// CREATE
export const createTask = (data) => api.post("/tasks", data);

// DELETE
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// UPDATE
export const updateTask = async (id, data) => {
    return await api.put(`/tasks/${id}`, data);
};

// STATUS
export const updateStatus = (id, status) =>
    api.patch(`/tasks/${id}/status?status=${status}`);

export const assignTask = (taskId, userId) =>
    api.patch(`/tasks/${taskId}/assign/${userId}`);