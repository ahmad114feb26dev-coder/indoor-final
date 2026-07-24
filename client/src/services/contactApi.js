import api from "./api";

export const contactApi = {
  submitMessage: async (formData) => {
    const res = await api.post("/contact", formData);
    return res.data;
  },
};
