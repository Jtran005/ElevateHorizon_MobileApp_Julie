import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { ErrorState, LoadingState } from "../components/StateFeedback";
import requestService from "../service/requestService";
import { formatAustralianDate } from "../utils/helpers";

export default function RegisterScreen() {
  const [searchParams] = useSearchParams();
  const initialEventId = searchParams.get("eventId") || "";

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [eventId, setEventId] = useState(initialEventId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchEvents() {
      try {
        const data = await requestService.getEvents();
        if (!ignore) {
          setEvents(data);
          if (!initialEventId && data.length > 0) {
            setEventId(String(data[0].id));
          }
        }
      } catch (err) {
        if (!ignore) {
          setLoadError(err.message || "Unable to load events.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchEvents();
    return () => {
      ignore = true;
    };
  }, [initialEventId]);

  const validate = () => {
    const errors = {};
    if (!eventId) errors.eventId = "Please select an event.";
    if (!name.trim()) errors.name = "Name is required.";
    if (!email.trim() || !email.includes("@")) {
      errors.email = "Enter a valid email.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitSuccess("");
    setSubmitError("");

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await requestService.registerForEvent({
        eventId: Number(eventId),
        name,
        email,
        phone
      });
      setSubmitSuccess(response.message);
      setName("");
      setEmail("");
      setPhone("");
      setFieldErrors({});
    } catch (err) {
      setSubmitError(err.message || "Unable to register. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <Header title="Register" showBack />

      <main className="page-container">
        {loading && <LoadingState message="Loading registration form..." />}

        {!loading && loadError && <ErrorState message={loadError} />}

        {!loading && !loadError && (
          <form className="card" onSubmit={handleSubmit} noValidate>
            {submitSuccess && <div className="alert alert-success">{submitSuccess}</div>}
            {submitError && <div className="alert alert-error">{submitError}</div>}

            <div className="form-group">
              <label className="form-label" htmlFor="reg-event">
                Select an event
              </label>
              <select
                id="reg-event"
                className="form-select"
                value={eventId}
                onChange={(e) => setEventId(e.target.value)}
              >
                <option value="">-- Choose an event --</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} ({formatAustralianDate(ev.date)} • {ev.spotsRemaining} spots left)
                  </option>
                ))}
              </select>
              {fieldErrors.eventId && <p className="field-error">{fieldErrors.eventId}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-name">
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                className="form-input"
                placeholder="e.g. Julie Tran"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {fieldErrors.name && <p className="field-error">{fieldErrors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                className="form-input"
                placeholder="e.g. julie@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-phone">
                Phone (optional)
              </label>
              <input
                id="reg-phone"
                type="tel"
                className="form-input"
                placeholder="e.g. 0412 345 678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Registration"}
            </button>
          </form>
        )}
      </main>

      <BottomNav />
    </div>
  );
}