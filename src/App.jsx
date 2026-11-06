import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import HomeScreen from "./HomeScreen";
import SettingsScreen from './SettingsScreen';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
      </Routes>
    </Router>
  );
}

export default App