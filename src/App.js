import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AlertsPage from "./pages/AlertsPage";

function App() {
  // State to store alerts
  const [alerts, setAlerts] = useState([]);

  // Function to trigger a new alert
  const triggerPanic = () => {
    const newAlert = {
      id: Date.now(),
      message: "🚨 SOS sent! Authorities notified.",
      time: new Date().toLocaleTimeString(),
    };
    setAlerts([newAlert, ...alerts]);
  };

  return (
    <Router>
      {/* Header with navigation */}
      <Header />

      {/* Routes for pages */}
      <Routes>
        <Route path="/" element={<HomePage triggerPanic={triggerPanic} />} />
        <Route path="/alerts" element={<AlertsPage alerts={alerts} />} />
      </Routes>
    </Router>
  );
}

export default App;
