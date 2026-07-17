import api from "./axios";

export const addAvailableSlot = (data) => api.post("/bookings/slots", data);

export const removeAvailableSlot = (slotId) => api.delete(`/bookings/slots/${slotId}`);

export const getMentorSlots = (mentorId) => api.get(`/bookings/mentor/${mentorId}/slots`);

export const bookSlot = (data) => api.post("/bookings/book", data);

export const cancelBooking = (bookingId) => api.patch(`/bookings/${bookingId}/cancel`);

export const getMybookings = () => api.get("/bookings/my-bookings");