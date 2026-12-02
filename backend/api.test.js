import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = "http://localhost:3000";

test("GET /api/events returns list of events", async () => {
  const res = await fetch(`${BASE_URL}/api/events`);
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.success, true);
  assert.ok(Array.isArray(body.data) && body.data.length > 0);
});

test("GET /api/events/1 returns Morning Yoga", async () => {
  const res = await fetch(`${BASE_URL}/api/events/1`);
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.data.title, "Morning Yoga");
});

test("POST /api/registrations rejects missing fields with 400", async () => {
  const res = await fetch(`${BASE_URL}/api/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ eventId: 1, name: "", email: "" })
  });
  assert.equal(res.status, 400);
});

test("POST and DELETE /api/events creates and cleans up test event", async () => {
  const createRes = await fetch(`${BASE_URL}/api/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Test Event",
      date: "2026-12-10",
      startTime: "10:00",
      endTime: "11:00",
      location: "Test Hall",
      category: "Social",
      capacity: 10
    })
  });
  const created = await createRes.json();
  assert.equal(createRes.status, 201);

  const deleteRes = await fetch(`${BASE_URL}/api/events/${created.data.id}`, {
    method: "DELETE"
  });
  assert.equal(deleteRes.status, 200);
});