import api from "./api";

export const slotApi = {
  getAvailableSlots: async (sportSlug, dateStr) => {
    const res = await api.get("/slots/available", {
      params: { sport: sportSlug, date: dateStr },
    });
    return res.data;
  },
};
