import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

export default function SettingsScreen({ settings, setSettings }) {
  const handleTextSize = (size) => {
    setSettings({ ...settings, textSize: size });
  };

  const handleToggleDarkMode = () => {
    setSettings({ ...settings, darkMode: !settings.darkMode });
  };

  const handleToggleSound = () => {
    setSettings({ ...settings, soundEnabled: !settings.soundEnabled });
  };

  return (
    <div className="app-shell">
      <Header title="Settings" showBack />

      <main className="page-container">
        <section className="card">
          <h2>Text Size</h2>
          <p className="event-meta">Adjust text size across all screens for readability.</p>
          <div className="size-buttons">
            {["small", "medium", "large"].map((size) => (
              <button
                key={size}
                type="button"
                className={`btn ${settings.textSize === size ? "btn-primary" : "btn-secondary"}`}
                onClick={() => handleTextSize(size)}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>
        </section>

        <section className="card setting-row">
          <div>
            <h2>Dark Mode</h2>
            <p className="event-meta">Toggle between Light and Dark themes.</p>
          </div>
          <button
            type="button"
            className={`btn ${settings.darkMode ? "btn-primary" : "btn-secondary"}`}
            onClick={handleToggleDarkMode}
          >
            {settings.darkMode ? "On" : "Off"}
          </button>
        </section>

        <section className="card setting-row">
          <div>
            <h2>App Sounds</h2>
            <p className="event-meta">Enable or disable interface sound feedback.</p>
          </div>
          <button
            type="button"
            className={`btn ${settings.soundEnabled ? "btn-primary" : "btn-secondary"}`}
            onClick={handleToggleSound}
          >
            {settings.soundEnabled ? "On" : "Off"}
          </button>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}