import api from "./api";

export const packageApi = {
  getPackages: async (sportSlug) => {
    const params = sportSlug ? { sport: sportSlug } : {};
    const res = await api.get("/packages", { params });
    return res.data;
  },
};
