import api from "./api";

export const blogApi = {
  getBlogs: async () => {
    const res = await api.get("/blogs");
    return res.data;
  },
  getBlogBySlug: async (slug) => {
    const res = await api.get(`/blogs/${slug}`);
    return res.data;
  },
};
