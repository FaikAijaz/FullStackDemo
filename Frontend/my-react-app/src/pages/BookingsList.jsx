import { useState, useEffect } from "react";
import { fetchBookings, cancelBooking } from "../services/api";

function BookingsList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await fetchBookings();
      setBookings(data.bookings);
      setLoading(false);
    };
    load();
  }, []);

  const handleCancel = async (id) => {
    const result = await cancelBooking(id);
    if (result.success) {
      // Remove from UI without refetching
      setBookings(bookings.filter(b => b.id !== id));
    }
  };

  if (loading) return <p>Loading bookings...</p>;

  if (bookings.length === 0) return <p>No bookings yet.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Bookings</h2>
      {bookings.map(booking => (
        <div key={booking.id} style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "12px"
        }}>
          <p><strong>{booking.name}</strong> — {booking.service}</p>
          <p>{booking.date} at {booking.time}</p>
          <p style={{ color: "green" }}>Status: {booking.status}</p>
          <button
            onClick={() => handleCancel(booking.id)}
            style={{ color: "red", background: "none", border: "1px solid red",
              padding: "4px 12px", cursor: "pointer", borderRadius: "4px" }}
          >
            Cancel
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookingsList;