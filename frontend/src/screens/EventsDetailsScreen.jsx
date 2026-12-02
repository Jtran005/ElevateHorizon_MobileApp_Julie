import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { ErrorState, LoadingState } from "../components/StateFeedback";
import requestService from "../service/requestService";
import { getTodayDate, mockEvents } from "../data/mockEvents";
import { formatAustralianDate } from "../utils/helpers";

export default function EventDetailsScreen() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eventItem, setEventItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchEvent() {
      try {
        const data = await requestService.getEventById(id);
        if (!ignore) {
          setEventItem(data);
          setEditTitle(data.title);
          setEditLocation(data.location);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load event details.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchEvent();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      const updated = await requestService.updateEvent(id, {
        title: editTitle,
        location: editLocation
      });
      setEventItem(updated);
      setEditing(false);
      setStatusMsg("Event updated successfully.");
    } catch (err) {
      setStatusMsg(err.message || "Failed to update event.");
    }
  };

  const handleDelete = async () => {
    try {
      await requestService.deleteEvent(id);
      navigate("/events");
    } catch (err) {
      setStatusMsg(err.message || "Failed to delete event.");
    }
  };

  return (
    <div className="app-shell">
      <Header title="Event Details" showBack />

      <main className="page-container">
        {loading && <LoadingState message="Loading event details..." />}

        {!loading && error && (
          <ErrorState
            message={error}
            onUseOffline={() => {
              const found = mockEvents.find((e) => String(e.id) === String(id));
              if (found) {
                setEventItem(found);
                setError("");
              }
            }}
          />
        )}

        {!loading && !error && eventItem && (
          <>
            {statusMsg && <div className="alert alert-success">{statusMsg}</div>}

            <section className="card">
              <div className="event-card-header">
                <h2>{eventItem.title}</h2>
                {eventItem.isCancelled && <span className="tag tag-cancelled">Cancelled</span>}
              </div>

              <p style={{ lineHeight: 1.5, marginTop: "10px" }}>{eventItem.description}</p>

              <p className="event-meta">
                📅 <strong>Date:</strong> {formatAustralianDate(eventItem.date)}
              </p>
              <p className="event-meta">
                🕒 <strong>Time:</strong> {eventItem.startTime}–{eventItem.endTime}
              </p>
              <p className="event-meta">
                📍 <strong>Location:</strong> {eventItem.location}
              </p>
              <p className="event-meta">
                👥 <strong>Capacity:</strong> {eventItem.spotsRemaining} spots remaining (out of{" "}
                {eventItem.capacity})
              </p>

              <div className="tag-row">
                <span className="tag">{eventItem.category}</span>
                {eventItem.date === getTodayDate() && (
                  <span className="tag tag-today">Today</span>
                )}
              </div>

              <div className="filter-controls-row" style={{ marginTop: "18px" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={eventItem.isCancelled || eventItem.spotsRemaining <= 0}
                  onClick={() => navigate(`/register?eventId=${eventItem.id}`)}
                >
                  {eventItem.spotsRemaining <= 0 ? "Event Full" : "Register"}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditing((prev) => !prev)}
                >
                  {editing ? "Cancel Edit" : "Edit Event"}
                </button>

                <button type="button" className="btn btn-danger" onClick={handleDelete}>
                  Delete Event
                </button>
              </div>
            </section>

            {editing && (
              <section className="card">
                <h3 style={{ marginBottom: "12px" }}>Update Event</h3>
                <form onSubmit={handleSaveEdit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="edit-title">Event Title</label>
                    <input
                      id="edit-title"
                      className="form-input"
                      required
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="edit-location">Location</label>
                    <input
                      id="edit-location"
                      className="form-input"
                      required
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </form>
              </section>
            )}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}