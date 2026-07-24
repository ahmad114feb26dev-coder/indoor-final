import api from "./api";

export const sportApi = {
  getSports: async () => {
    const res = await api.get("/sports");
    return res.data;
  },
  getSportBySlug: async (slug) => {
    const res = await api.get(`/sports/${slug}`);
    return res.data;
  },
};
