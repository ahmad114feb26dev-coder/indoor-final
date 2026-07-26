import api from "./api";

export const featureApi = {
  getFeatures: async () => {
    const res = await api.get("/features");
    return res.data;
  },
};
