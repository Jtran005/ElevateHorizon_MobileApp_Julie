import { useNavigate } from "react-router-dom";
import { getTodayDate } from "../data/mockEvents";
import { formatAustralianDate } from "../utils/helpers";

export default function EventCard({ eventItem }) {
  const navigate = useNavigate();
  const isToday = eventItem.date === getTodayDate();

  return (
    <article
      className="card event-card"
      onClick={() => navigate(`/events/${eventItem.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate(`/events/${eventItem.id}`);
        }
      }}
    >
      <div className="event-card-header">
        <h3 className="event-card-title">{eventItem.title}</h3>
        {eventItem.isCancelled && <span className="tag tag-cancelled">Cancelled</span>}
      </div>

      <p className="event-meta">
        📅 {formatAustralianDate(eventItem.date)} &nbsp;•&nbsp; 🕒 {eventItem.startTime}–
        {eventItem.endTime}
      </p>
      <p className="event-meta">📍 {eventItem.location}</p>
      <p className="event-meta">
        <strong>Spots remaining:</strong> {eventItem.spotsRemaining} / {eventItem.capacity}
      </p>

      <div className="tag-row">
        <span className="tag">{eventItem.category}</span>
        {isToday && <span className="tag tag-today">Today</span>}
      </div>
    </article>
  );
}