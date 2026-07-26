import api from "./api";

export const heroApi = {
  getHero: async () => {
    const res = await api.get("/hero");
    return res.data;
  },
};
