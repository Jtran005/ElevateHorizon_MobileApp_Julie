import { Link, useNavigate } from "react-router-dom";

export default function Header({ title, showBack = false}) {
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="header-side">
        {showBack && (
          <button
            type="button"
            className="back-btn"
            aria-label="Go back"
            onClick={() => navigate(-1)}
          >
            &lt;
          </button>
        )}
      </div>
      <h1 className="header-title-box">{title}</h1>
      <div className="header-side header-side-right">

      <Link to="/settings" className="gear-btn" aria-label="Open Settings">
        ⚙️
      </Link>
      </div>
    </header>
  );
}