import express from "express";
import cors from "cors";
import {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getAllRegistrations,
  addRegistration
} from "./dataStore.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ success: true, message: "Elevate Horizon Connect API is running" });
});

app.get("/api/events", (req, res) => {
  const { q, category, date } = req.query;
  let events = getAllEvents();

  if (q && q.trim() !== "") {
    const keyword = q.trim().toLowerCase();
    events = events.filter(
      (eventItem) =>
        eventItem.title.toLowerCase().includes(keyword) ||
        eventItem.description.toLowerCase().includes(keyword) ||
        eventItem.location.toLowerCase().includes(keyword) ||
        eventItem.category.toLowerCase().includes(keyword)
    );
  }

  if (category && category.trim() !== "" && category !== "All") {
    events = events.filter(
      (eventItem) => eventItem.category.toLowerCase() === category.trim().toLowerCase()
    );
  }

  if (date && date.trim() !== "") {
    events = events.filter((eventItem) => eventItem.date === date.trim());
  }

  res.json({ success: true, data: events });
});

app.get("/api/events/:id", (req, res) => {
  const eventItem = getEventById(req.params.id);
  if (!eventItem) {
    return res.status(404).json({ success: false, message: "Event not found." });
  }
  res.json({ success: true, data: eventItem });
});

app.post("/api/events", (req, res) => {
  const { title, date, startTime, endTime, location, category } = req.body;
  if (!title || !date || !startTime || !endTime || !location || !category) {
    return res.status(400).json({
      success: false,
      message: "Title, date, startTime, endTime, location, and category are required."
    });
  }
  const created = createEvent(req.body);
  res.status(201).json({ success: true, data: created });
});

app.put("/api/events/:id", (req, res) => {
  const updated = updateEvent(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: "Event not found." });
  }
  res.json({ success: true, data: updated });
});

app.delete("/api/events/:id", (req, res) => {
  const deleted = deleteEvent(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: "Event not found." });
  }
  res.json({ success: true, message: "Event deleted." });
});

app.get("/api/registrations", (req, res) => {
  res.json({ success: true, data: getAllRegistrations() });
});

app.post("/api/registrations", (req, res) => {
  const { eventId, name, email, phone } = req.body;

  if (!eventId || !name || !name.trim() || !email || !email.trim()) {
    return res.status(400).json({
      success: false,
      message: "Event, full name, and valid email are required."
    });
  }

  const result = addRegistration({ eventId, name, email, phone });
  if (result.error) {
    return res.status(result.status).json({ success: false, message: result.error });
  }

  res.status(201).json({
    success: true,
    message: result.message,
    data: result.data
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});