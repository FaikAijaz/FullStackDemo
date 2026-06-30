require("dotenv").config();
const express = require("express");


const cors = require("cors");
const bookingsRouter = require("./routes/bookings");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/bookings", bookingsRouter);

app.listen(3000, () => console.log("Backend running on port 3000"));