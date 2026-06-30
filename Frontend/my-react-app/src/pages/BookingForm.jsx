import { useState } from "react";
import { createBooking } from "../services/api";

function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: ""
  });

  const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"
  const [confirmation, setConfirmation] = useState(null);

  // One handler for all inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // Convert frontend data into backend format
      const bookingData = {
        business_id: 1, // Hardcoded for now
        customer_name: form.name,
        customer_phone: form.phone,
        service: form.service,
        date: form.date,
        time: form.time
      };

      const result = await createBooking(bookingData);

      if (result.success) {
        setStatus("success");
        setConfirmation(result.booking);

        // Reset form
        setForm({
          name: "",
          phone: "",
          service: "",
          date: "",
          time: ""
        });
      } else {
        setStatus("error");
      }

    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  // Show confirmation after successful booking
  if (status === "success" && confirmation) {
    return (
      <div style={{ padding: "20px", color: "green" }}>
        <h2>✅ Booking Confirmed!</h2>

        <p><strong>Name:</strong> {confirmation.customer_name}</p>
        <p><strong>Phone:</strong> {confirmation.customer_phone}</p>
        <p><strong>Service:</strong> {confirmation.service}</p>
        <p><strong>Date:</strong> {confirmation.date}</p>
        <p><strong>Time:</strong> {confirmation.time}</p>
        <p><strong>Booking ID:</strong> {confirmation.id}</p>

        <button onClick={() => {
          setStatus(null);
          setConfirmation(null);
        }}>
          Make Another Booking
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Book an Appointment</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >

        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <select
          name="service"
          value={form.service}
          onChange={handleChange}
        >
          <option value="">Select a Service</option>
          <option value="Haircut">Haircut</option>
          <option value="Beard Trim">Beard Trim</option>
          <option value="Hair Colour">Hair Colour</option>
        </select>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
        />

        {status === "error" && (
          <p style={{ color: "red" }}>
            Something went wrong. Please try again.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Booking..." : "Book Now"}
        </button>

      </form>
    </div>
  );
}

export default BookingForm;