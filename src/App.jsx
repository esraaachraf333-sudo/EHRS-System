import React from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Booking from "./pages/Booking";
import MedicalHistory from "./pages/MedicalHistory";
import Imaging from "./pages/Imaging";
import PersonalInformation from "./pages/PersonalInformation";
import Prescriptions from "./pages/Prescriptions";
import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { useState } from "react";
import { useLang } from "./context/LanguageContext";
import "./App.css";

function AppInner() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { lang, toggleLanguage } = useLang();

  return (
    <div className="app-layout">
      {sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />
      )}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        {/* Global Topbar */}
        <div className="global-topbar">
          <button className="hamburger-btn-inline" onClick={() => setSidebarOpen(true)}>
            ☰
          </button>
          <div className="topbar-right">
            <button className="lang-toggle-global" onClick={toggleLanguage}>
              🌐 {lang === "en" ? "عربي" : "English"}
            </button>
           <button className="logout-btn-global">
              {lang === "en" ? "Logout" : "تسجيل الخروج"}
            </button>
            {/* <span className="bell-icon">🔔</span> */}
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/medical-history" element={<MedicalHistory />} />
          <Route path="/imaging" element={<Imaging />} />
          <Route path="/personal-information" element={<PersonalInformation />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}

export default App;
