// Base URL in one place — change this when you deploy
const BASE_URL = "http://localhost:3000";

// GET all bookings
export const fetchBookings = async () => {
  const response = await fetch(`${BASE_URL}/bookings?business_id=1`);
  const data = await response.json();
  return data;
};

// POST — create a booking
export const createBooking = async (bookingData) => {
  const response = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookingData)
  });
  const data = await response.json();
  return data;
};

// DELETE — cancel a booking
export const cancelBooking = async (id) => {
  const response = await fetch(`${BASE_URL}/bookings/${id}`, {
    method: "DELETE"
  });
  const data = await response.json();
  return data;
};