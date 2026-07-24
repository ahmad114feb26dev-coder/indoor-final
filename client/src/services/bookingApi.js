import api from "./api";

export const bookingApi = {
  createBooking: async (bookingData) => {
    const res = await api.post("/bookings", bookingData);
    return res.data;
  },
  getMyBookings: async () => {
    const res = await api.get("/bookings/my");
    return res.data;
  },
  cancelBooking: async (id) => {
    const res = await api.put(`/bookings/${id}/cancel`);
    return res.data;
  },
};
