import React from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";
import photo from "../images/photo.jpg";
import { useLang } from "../context/LanguageContext";

//تحويل الأرقام للعربي
const toArabicNums = (str) =>
  String(str).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// تحويل التاريخ الإنجليزي للعربي
const toArabicDate = (dateStr) => {
  const months = {
    Jan: "يناير", Feb: "فبراير", Mar: "مارس", Apr: "أبريل",
    May: "مايو", Jun: "يونيو", Jul: "يوليو", Aug: "أغسطس",
    Sep: "سبتمبر", Oct: "أكتوبر", Nov: "نوفمبر", Dec: "ديسمبر"
  };
  return dateStr
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, m => months[m])
    .replace(/\d+/g, d => toArabicNums(d));
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const isAr = lang === "ar";

  const fmt = (val) => isAr ? toArabicNums(val) : val;
  const fmtDate = (d) => isAr ? toArabicDate(d) : d;

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h2>{t.patientDashboard}</h2>
        </div>
        <div className="header-right">
          <div className="patient-info">
            <img src={photo} alt="patient" className="patient-img" />
            <div>
              <p>{lang === "ar" ? "جني محمد" : "Jana Mo"}</p>
              <span className="patient-id">
                {t.patientId}: {isAr ? "PT-٠٠١٤" : "PT-0014"}
              </span>
            </div>
          </div>
          {/* <div className="icons">
            <button className="logout-btn">{t.logout}</button>
          </div> */}
        </div>
      </div>

      {/* Vital Signs */}
      <div className="vital-section">
        <h3 className="section-title">{t.vitalSigns}</h3>
        <div className="vital-grid">
          <div className="vital-card"><div className="vital-top"><span className="icon">🌡</span><p>{t.temperature}</p></div><h4>{fmt("37.0")} °C</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">❤️</span><p>{t.heartRate}</p></div><h4>{fmt("72")} {isAr ? "ن/د" : "bpm"}</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">🩺</span><p>{t.bloodPressure}</p></div><h4>{isAr ? `${toArabicNums(80)}/${toArabicNums(120)}` : "120/80"}</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">🫁</span><p>{t.oxygenSat}</p></div><h4>{fmt("88")}%</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">⚖️</span><p>{t.weight}</p></div><h4>{fmt("73")} {isAr ? "كجم" : "kg"}</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">📏</span><p>{t.height}</p></div><h4>{fmt("172")} {isAr ? "سم" : "cm"}</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">📊</span><p>{t.bmi}</p></div><h4>{fmt("23.8")}</h4></div>
          <div className="vital-card"><div className="vital-top"><span className="icon">🩸</span><p>{t.bloodType}</p></div><h4>O+</h4></div>
        </div>
      </div>

      {/* Upcoming Appointment */}
      <div className="upcoming-section">
        <h3 className="section-title">{t.upcomingAppointment}</h3>
        <div className="upcoming-card">
          <div className="appointment-info">
            <p className="appointment-time">{t.todayAt}</p>
            <h4 className="doctor-name">{t.drAhmed}</h4>
          </div>
          <button className="primary-btn" onClick={() => navigate("/appointments")}>
            {t.viewFullAppointment}
          </button>
        </div>
      </div>

      {/* Recent Visits */}
      <div className="recent-section">
        <h3 className="section-title">{t.recentVisits}</h3>
        <div className="recent-card">
          <table className="visit-table">
            <thead>
              <tr>
                <th>{t.date}</th>
                <th>{t.diagnosis}</th>
                <th>{t.notes}</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>{fmtDate("15 Jun 2024")}</td><td>{t.hypertension}</td><td>{t.bloodPressureHigh}</td></tr>
              <tr><td>{fmtDate("10 Feb 2024")}</td><td>{t.diabetes}</td><td>{t.bloodSugarHigh}</td></tr>
              <tr><td>{fmtDate("05 Jan 2024")}</td><td>{t.flu}</td><td>{t.feverCough}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}










