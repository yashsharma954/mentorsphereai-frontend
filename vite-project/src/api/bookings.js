import api from "./axios";

export const addAvailableSlot = (data) => api.post("/Bookings/slots", data);

export const removeAvailableSlot = (slotId) => api.delete(`/Bookings/slots/${slotId}`);

export const getMentorSlots = (mentorId) => api.get(`/Bookings/mentor/${mentorId}/slots`);

export const bookSlot = (data) => api.post("/Bookings/book", data);

export const cancelBooking = (bookingId) => api.patch(`/Bookings/${bookingId}/cancel`);

export const getMyBookings = () => api.get("/Bookings/my-Bookings");