import api from "./api";

export const adminApi = {
  getDashboardStats: async () => {
    const res = await api.get("/admin/dashboard/stats");
    return res.data;
  },
  // Bookings
  getBookings: async (filters = {}) => {
    const res = await api.get("/admin/bookings", { params: filters });
    return res.data;
  },
  updateBookingStatus: async (id, statusData) => {
    const res = await api.put(`/admin/bookings/${id}/status`, statusData);
    return res.data;
  },
  createManualBooking: async (bookingData) => {
    const res = await api.post("/admin/bookings/manual", bookingData);
    return res.data;
  },

  // Slots
  getSlots: async (filters = {}) => {
    const res = await api.get("/admin/slots", { params: filters });
    return res.data;
  },
  bulkGenerateSlots: async (data) => {
    const res = await api.post("/admin/slots/bulk-generate", data);
    return res.data;
  },
  toggleBlockSlot: async (id) => {
    const res = await api.put(`/admin/slots/${id}/toggle-block`);
    return res.data;
  },
  deleteSlot: async (id) => {
    const res = await api.delete(`/admin/slots/${id}`);
    return res.data;
  },

  // Sports
  getSports: async () => {
    const res = await api.get("/admin/sports");
    return res.data;
  },
  createSport: async (data) => {
    const res = await api.post("/admin/sports", data);
    return res.data;
  },
  updateSport: async (id, data) => {
    const res = await api.put(`/admin/sports/${id}`, data);
    return res.data;
  },
  deleteSport: async (id) => {
    const res = await api.delete(`/admin/sports/${id}`);
    return res.data;
  },

  // Packages
  createPackage: async (data) => {
    const res = await api.post("/admin/packages", data);
    return res.data;
  },
  updatePackage: async (id, data) => {
    const res = await api.put(`/admin/packages/${id}`, data);
    return res.data;
  },
  deletePackage: async (id) => {
    const res = await api.delete(`/admin/packages/${id}`);
    return res.data;
  },

  // Users
  getUsers: async () => {
    const res = await api.get("/admin/users");
    return res.data;
  },
  toggleUserActive: async (id) => {
    const res = await api.put(`/admin/users/${id}/toggle-active`);
    return res.data;
  },

  // Blogs
  getBlogs: async () => {
    const res = await api.get("/admin/blogs");
    return res.data;
  },
  createBlog: async (data) => {
    const res = await api.post("/admin/blogs", data);
    return res.data;
  },
  updateBlog: async (id, data) => {
    const res = await api.put(`/admin/blogs/${id}`, data);
    return res.data;
  },
  deleteBlog: async (id) => {
    const res = await api.delete(`/admin/blogs/${id}`);
    return res.data;
  },

  // Gallery
  uploadGalleryImage: async (formData) => {
    const res = await api.post("/admin/gallery", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },
  deleteGalleryImage: async (id) => {
    const res = await api.delete(`/admin/gallery/${id}`);
    return res.data;
  },

  // Messages
  getMessages: async () => {
    const res = await api.get("/admin/messages");
    return res.data;
  },
  toggleMessageRead: async (id) => {
    const res = await api.put(`/admin/messages/${id}/read`);
    return res.data;
  },
  deleteMessage: async (id) => {
    const res = await api.delete(`/admin/messages/${id}`);
    return res.data;
  },
};
