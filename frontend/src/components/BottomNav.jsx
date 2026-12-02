import { NavLink } from "react-router-dom";

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <NavLink
        to="/"
        end
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <span aria-hidden="true">🏠</span>
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/events"
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <span aria-hidden="true">📅</span>
        <span>Events</span>
      </NavLink>
    </nav>
  );
}