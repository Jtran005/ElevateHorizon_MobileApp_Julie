import { useEffect, useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import EventCard from "../components/EventCard";
import { EmptyState, ErrorState, LoadingState } from "../components/StateFeedback";
import requestService from "../service/requestService";
import { getTodayDate, mockEvents } from "../data/mockEvents";

const CATEGORIES = ["All", "Today", "Fitness", "Outdoors", "Athletics", "Family", "Social", "Music"];

const EMPTY_FORM = {
  title: "",
  date: getTodayDate(),
  startTime: "10:00",
  endTime: "11:00",
  location: "",
  category: "Fitness",
  description: "",
  capacity: 20
};

export default function EventsScreen() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");

  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState(EMPTY_FORM);
  const [formMessage, setFormMessage] = useState("");

  const loadEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await requestService.getEvents();
      setEvents(data);
    } catch (err) {
      setError(err.message || "Unable to load events. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    async function fetchInitial() {
      try {
        const data = await requestService.getEvents();
        if (!ignore) {
          setEvents(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load events. Please try again later.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchInitial();
    return () => {
      ignore = true;
    };
  }, []);

  const clearFilters = () => {
    setSearchText("");
    setSelectedCategory("All");
    setSelectedDate("");
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    setFormMessage("");
    try {
      const created = await requestService.createEvent(newEvent);
      setEvents((prev) => [...prev, created]);
      setNewEvent(EMPTY_FORM);
      setShowAddForm(false);
      setFormMessage(`Event "${created.title}" added successfully.`);
    } catch (err) {
      setFormMessage(err.message || "Could not create event.");
    }
  };

  const today = getTodayDate();

  const filteredEvents = events.filter((eventItem) => {
    const matchesKeyword =
      searchText.trim() === "" ||
      eventItem.title.toLowerCase().includes(searchText.trim().toLowerCase()) ||
      eventItem.location.toLowerCase().includes(searchText.trim().toLowerCase()) ||
      eventItem.description.toLowerCase().includes(searchText.trim().toLowerCase());

    let matchesCategory = true;
    if (selectedCategory === "Today") {
      matchesCategory = eventItem.date === today;
    } else if (selectedCategory !== "All") {
      matchesCategory =
        eventItem.category.toLowerCase() === selectedCategory.toLowerCase();
    }

    const matchesDate = selectedDate === "" || eventItem.date === selectedDate;

    return matchesKeyword && matchesCategory && matchesDate;
  });

  return (
    <div className="app-shell">
      <Header title="Events" />

      <main className="page-container">
        <section className="card">
          <input
            type="search"
            className="search-input"
            placeholder="Search Events..."
            aria-label="Search Events"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <div className="pills-row">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`pill-btn ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="filter-controls-row">
            <input
              type="date"
              className="form-input"
              aria-label="Filter by date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
            <button type="button" className="btn btn-primary" onClick={clearFilters}>
              Clear filters
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowAddForm((prev) => !prev)}
            >
              {showAddForm ? "Close Form" : "+ Add Event"}
            </button>
          </div>
        </section>

        {formMessage && <div className="alert alert-success">{formMessage}</div>}

        {showAddForm && (
          <section className="card">
            <h2 style={{ marginBottom: "12px" }}>Add New Event</h2>
            <form onSubmit={handleAddEvent}>
              <div className="form-group">
                <label className="form-label" htmlFor="new-title">Title</label>
                <input
                  id="new-title"
                  className="form-input"
                  required
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="new-date">Date</label>
                <input
                  id="new-date"
                  type="date"
                  className="form-input"
                  required
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                />
              </div>

              <div className="filter-controls-row" style={{ marginBottom: "14px" }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label" htmlFor="new-start">Start Time</label>
                  <input
                    id="new-start"
                    type="time"
                    className="form-input"
                    required
                    value={newEvent.startTime}
                    onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" htmlFor="new-end">End Time</label>
                  <input
                    id="new-end"
                    type="time"
                    className="form-input"
                    required
                    value={newEvent.endTime}
                    onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="new-location">Location</label>
                <input
                  id="new-location"
                  className="form-input"
                  required
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="new-category">Category</label>
                <select
                  id="new-category"
                  className="form-select"
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                >
                  {CATEGORIES.filter((c) => c !== "All" && c !== "Today").map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="new-capacity">Capacity</label>
                <input
                  id="new-capacity"
                  type="number"
                  min="1"
                  className="form-input"
                  required
                  value={newEvent.capacity}
                  onChange={(e) => setNewEvent({ ...newEvent, capacity: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="new-desc">Description</label>
                <textarea
                  id="new-desc"
                  className="form-textarea"
                  rows="3"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary">Save Event</button>
            </form>
          </section>
        )}

        <p className="section-status">
          Showing: {selectedCategory} • {filteredEvents.length} result(s)
        </p>

        {loading && <LoadingState />}

        {!loading && error && (
          <ErrorState
            message={error}
            onRetry={loadEvents}
            onUseOffline={() => {
              setEvents(mockEvents);
              setError("");
            }}
          />
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <EmptyState onClear={clearFilters} />
        )}

        {!loading && !error && filteredEvents.length > 0 && (
          <div className="events-grid">
            {filteredEvents.map((eventItem) => (
              <EventCard key={eventItem.id} eventItem={eventItem} />
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}