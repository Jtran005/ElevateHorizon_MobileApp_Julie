import { useEffect, useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import EventCard from "../components/EventCard";
import { EmptyState, ErrorState, LoadingState } from "../components/StateFeedback";
import requestService from "../service/requestService";
import { getTodayDate, mockEvents } from "../data/mockEvents";

const HOME_CATEGORIES = ["Today", "Fitness", "Outdoors", "Athletics", "Family", "Social", "Music"];

export default function HomeScreen() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Today");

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

  const today = getTodayDate();

  const filteredEvents = events.filter((eventItem) => {
    const matchesSearch =
      searchText.trim() === "" ||
      eventItem.title.toLowerCase().includes(searchText.trim().toLowerCase()) ||
      eventItem.location.toLowerCase().includes(searchText.trim().toLowerCase());

    if (selectedCategory === "Today") {
      return matchesSearch && eventItem.date === today;
    }

    return (
      matchesSearch &&
      eventItem.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  });

  return (
    <div className="app-shell">
      <Header title="Elevate Horizon Connect" showLogo />

      <main className="page-container">
        <section className="card welcome-card">
          <h2>Welcome</h2>
          <p>Find and register for Community Events</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSelectedCategory("Today");
              setSearchText("");
            }}
          >
            View Today&apos;s Events
          </button>
        </section>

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
            {HOME_CATEGORIES.map((category) => (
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
        </section>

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
          <EmptyState
            onClear={() => {
              setSearchText("");
              setSelectedCategory("Today");
            }}
          />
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