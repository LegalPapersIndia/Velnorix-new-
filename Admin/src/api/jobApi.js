import api from "./axios";

export const getAllJobsAdmin = () => api.get("/jobs/admin/all");
export const createJob = (formData) => api.post("/jobs", formData);
export const updateJob = (id, formData) => api.put(`/jobs/${id}`, formData);
export const updateJobStatus = (id, data) => api.patch(`/jobs/${id}/status`, data);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);