import api from "./api";

export const galleryApi = {
  getGallery: async (category) => {
    const params = category && category !== "All" ? { category } : {};
    const res = await api.get("/gallery", { params });
    return res.data;
  },
};
