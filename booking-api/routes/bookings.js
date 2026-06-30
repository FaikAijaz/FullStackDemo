const express = require("express");
const router = express.Router();
const supabase = require("../supabase");

// GET /bookings?business_id=1
router.get("/", async (req, res) => {
  try {
    const { business_id } = req.query;

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("business_id", business_id)
      .order("date", { ascending: true });

    if (error) throw error;

    res.json({ success: true, bookings: data });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// POST /bookings — create a booking
router.post("/", async (req, res) => {
  try {
    const { business_id, customer_name, customer_phone,
            service, date, time } = req.body;

    // Validate
    if (!business_id || !customer_name || !service || !date || !time) {
      return res.status(400).json({ error: "All fields required" });
    }

    // Check for double booking — same business, date, time
    const { data: existing } = await supabase
      .from("bookings")
      .select("id")
      .eq("business_id", business_id)
      .eq("date", date)
      .eq("time", time)
      .eq("status", "confirmed");

    if (existing && existing.length > 0) {
      return res.status(400).json({
        error: "This time slot is already booked"
      });
    }

    // Create booking
    const { data, error } = await supabase
      .from("bookings")
      .insert({
        business_id,
        customer_name,
        customer_phone,
        service,
        date,
        time,
        status: "confirmed"
      })
      .select()  // return the created row
      .single(); // return object not array

    if (error) throw error;

    res.status(201).json({ success: true, booking: data });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// PUT /bookings/:id — reschedule
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { date, time } = req.body;

    const { data, error } = await supabase
      .from("bookings")
      .update({ date, time })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, booking: data });

  } catch (error) {
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// DELETE /bookings/:id — cancel
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("bookings")
      .update({ status: "cancelled" })  // soft delete — keep the record
      .eq("id", id);

    if (error) throw error;

    res.json({ success: true, message: "Booking cancelled" });

  } catch (error) {
    res.status(500).json({ error: "Failed to cancel booking" });
  }
});

module.exports = router;