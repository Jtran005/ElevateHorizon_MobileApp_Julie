import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "data.json");

function getDateOffset(daysFromToday = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createInitialData() {
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  const nextWeek = getDateOffset(4);

  return {
    events: [
      {
        id: 1,
        title: "Morning Yoga",
        date: today,
        startTime: "08:30",
        endTime: "09:15",
        location: "Community Hall",
        category: "Fitness",
        description:
          "Enjoy a refreshing yoga session to start your day. This class is for beginners or all levels, focusing on flexibility, strength, and mental calm.",
        capacity: 15,
        spotsRemaining: 5,
        isCancelled: false
      },
      {
        id: 2,
        title: "Trail Walk",
        date: today,
        startTime: "11:30",
        endTime: "14:30",
        location: "Forest Trails",
        category: "Outdoors",
        description:
          "A guided social walk through the local forest trails followed by light refreshments.",
        capacity: 20,
        spotsRemaining: 15,
        isCancelled: false
      },
      {
        id: 3,
        title: "Beach Run",
        date: tomorrow,
        startTime: "11:40",
        endTime: "15:30",
        location: "Sandy Beach",
        category: "Athletics",
        description:
          "Friendly coastal group run for joggers and walkers of all speeds.",
        capacity: 25,
        spotsRemaining: 3,
        isCancelled: false
      },
      {
        id: 4,
        title: "Family Movie Night",
        date: tomorrow,
        startTime: "19:00",
        endTime: "21:30",
        location: "Civic Green Lawn",
        category: "Family",
        description:
          "Bring a picnic blanket and enjoy a family-friendly outdoor screening under the stars.",
        capacity: 50,
        spotsRemaining: 22,
        isCancelled: false
      },
      {
        id: 5,
        title: "Community Trivia Night",
        date: nextWeek,
        startTime: "18:30",
        endTime: "20:30",
        location: "Elevate Community Hall",
        category: "Social",
        description:
          "Test your general knowledge with neighbours! Teams of up to 6 people welcome.",
        capacity: 40,
        spotsRemaining: 12,
        isCancelled: false
      },
      {
        id: 6,
        title: "Sunday Live Acoustic Music",
        date: nextWeek,
        startTime: "14:00",
        endTime: "16:30",
        location: "Town Square Rotunda",
        category: "Music",
        description:
          "Live performances from local community musicians and acoustic groups.",
        capacity: 60,
        spotsRemaining: 30,
        isCancelled: false
      }
    ],
    registrations: []
  };
}

function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    const initialData = createInitialData();
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
    return initialData;
  }
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function getAllEvents() {
  return readDb().events;
}

export function getEventById(id) {
  const numericId = Number(id);
  return readDb().events.find((eventItem) => eventItem.id === numericId) || null;
}

export function createEvent(eventInput) {
  const db = readDb();
  const maxId = db.events.reduce((max, e) => Math.max(max, Number(e.id) || 0), 0);
  const capacity = Number(eventInput.capacity) || 20;

  const newEvent = {
    id: maxId + 1,
    title: eventInput.title.trim(),
    date: eventInput.date.trim(),
    startTime: eventInput.startTime.trim(),
    endTime: eventInput.endTime.trim(),
    location: eventInput.location.trim(),
    category: eventInput.category.trim(),
    description: (eventInput.description || "").trim(),
    capacity,
    spotsRemaining:
      eventInput.spotsRemaining !== undefined
        ? Number(eventInput.spotsRemaining)
        : capacity,
    isCancelled: Boolean(eventInput.isCancelled)
  };

  db.events.push(newEvent);
  writeDb(db);
  return newEvent;
}

export function updateEvent(id, updates) {
  const db = readDb();
  const numericId = Number(id);
  const index = db.events.findIndex((e) => e.id === numericId);
  if (index === -1) return null;

  db.events[index] = {
    ...db.events[index],
    ...updates,
    id: numericId
  };
  writeDb(db);
  return db.events[index];
}

export function deleteEvent(id) {
  const db = readDb();
  const numericId = Number(id);
  const index = db.events.findIndex((e) => e.id === numericId);
  if (index === -1) return false;

  db.events.splice(index, 1);
  writeDb(db);
  return true;
}

export function getAllRegistrations() {
  return readDb().registrations;
}

export function addRegistration({ eventId, name, email, phone = "" }) {
  const db = readDb();
  const numericEventId = Number(eventId);
  const eventItem = db.events.find((e) => e.id === numericEventId);

  if (!eventItem) {
    return { error: "Selected event was not found.", status: 404 };
  }
  if (eventItem.isCancelled) {
    return { error: "Unable to register. This event has been cancelled.", status: 400 };
  }
  if (eventItem.spotsRemaining <= 0) {
    return {
      error: "Unable to register. Event is full. Please choose another date.",
      status: 400
    };
  }

  eventItem.spotsRemaining -= 1;

  const newRegistration = {
    id: db.registrations.length + 1,
    eventId: numericEventId,
    eventTitle: eventItem.title,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    createdAt: new Date().toISOString()
  };

  db.registrations.push(newRegistration);
  writeDb(db);

  return {
    data: newRegistration,
    message: `Registration Successful — you are booked for ${eventItem.title}.`,
    status: 201
  };
}