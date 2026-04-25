import React from "react";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import {
  FaHome, FaCalendarAlt, FaBook, FaFileMedical,
  FaXRay, FaPrescriptionBottleAlt, FaUser, FaTimes, FaHeartbeat
} from "react-icons/fa";
import { useLang } from "../context/LanguageContext";

const Sidebar = ({ isOpen, onClose }) => {
  const { t } = useLang();

  return (
    <div className={`sidebar ${isOpen ? "mobile-open" : ""}`}>
      {/* Top */}
      <div className="top">
        <div className="logo">
          <div className="logo-icon">
            <FaHeartbeat />
          </div>
          <h3>EHRS</h3>
        </div>
        {/* Mobile close only */}
        <FaTimes className="toggle-btn mobile-close" onClick={onClose} />
      </div>

      {/* Menu */}
      <ul className="menu">
        <NavLink to="/" className="link" onClick={onClose} end>
          <li><FaHome /><span>{t.dashboard}</span></li>
        </NavLink>
        <NavLink to="/appointments" className="link" onClick={onClose}>
          <li><FaCalendarAlt /><span>{t.appointments}</span></li>
        </NavLink>
        <NavLink to="/booking" className="link" onClick={onClose}>
          <li><FaBook /><span>{t.booking}</span></li>
        </NavLink>
        <NavLink to="/medical-history" className="link" onClick={onClose}>
          <li><FaFileMedical /><span>{t.medicalHistory}</span></li>
        </NavLink>
        <NavLink to="/imaging" className="link" onClick={onClose}>
          <li><FaXRay /><span>{t.imaging}</span></li>
        </NavLink>
        <NavLink to="/prescriptions" className="link" onClick={onClose}>
          <li><FaPrescriptionBottleAlt /><span>{t.prescriptions}</span></li>
        </NavLink>
        <NavLink to="/personal-information" className="link" onClick={onClose}>
          <li><FaUser /><span>{t.personalInformation}</span></li>
        </NavLink>
      </ul>
    </div>
  );
};

export default Sidebar;
