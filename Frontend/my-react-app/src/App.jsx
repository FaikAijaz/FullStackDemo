import { useState } from "react";
import BookingForm from "./pages/BookingForm";
import BookingsList from "./pages/BookingsList";

function App() {
  const [view, setView] = useState("form"); // "form" | "list"

  return (
    <div>
      <nav style={{ padding: "16px", backgroundColor: "#222",
        display: "flex", gap: "16px" }}>
        <button
          onClick={() => setView("form")}
          style={{ color: "white", background: "none",
            border: "none", cursor: "pointer" }}>
          Book Appointment
        </button>
        <button
          onClick={() => setView("list")}
          style={{ color: "white", background: "none",
            border: "none", cursor: "pointer" }}>
          View Bookings
        </button>
      </nav>

      {view === "form" ? <BookingForm /> : <BookingsList />}
    </div>
  );
}

export default App;