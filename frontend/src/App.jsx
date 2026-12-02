import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomeScreen from "./screens/HomeScreen";
import EventsScreen from "./screens/EventsScreen";
import EventsDetailsScreen from "./screens/EventsDetailsScreen";
import RegisterScreen from "./screens/RegisterScreen";
import SettingsScreen from "./screens/SettingsScreen";

const STORAGE_KEY = "ehc_app_settings";

function App() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? JSON.parse(saved)
        : { textSize: "medium", darkMode: false, soundEnabled: true };
    } catch {
      return { textSize: "medium", darkMode: false, soundEnabled: true };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
    document.documentElement.setAttribute(
      "data-theme",
      settings.darkMode ? "dark" : "light"
    );
    document.documentElement.setAttribute("data-text-size", settings.textSize);
  }, [settings]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/events" element={<EventsScreen />} />
        <Route path="/events/:id" element={<EventsDetailsScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route
          path="/settings"
          element={<SettingsScreen settings={settings} setSettings={setSettings} />}
        />
      </Routes>
    </Router>
  );
}

export default App;