import React, { useState } from "react";
import "./personalinformation.css";
import defaultUser from "../images/photo.jpg";
import { useLang } from "../context/LanguageContext";

const toArabicNums = (str) =>
  String(str).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// الحقول اللي بتتترجم أرقامها لعربي (ماعدا email، fullName، bloodType)
const ARABIC_NUM_FIELDS = ["patientId", "phone", "height", "weight", "ssn", "age"];

// تحويل التاريخ  01/01/2000  →  ٠١/٠١/٢٠٠٠
const convertDateAr = (val) =>
  val.replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// ترجمة الجنس
const genderAr = (val) => {
  if (val.toLowerCase() === "female") return "أنثى";
  if (val.toLowerCase() === "male")   return "ذكر";
  return val;
};

// ترجمة المدينة / العنوان
const addressAr = (val) => {
  const map = {
    "Cairo, Egypt": "القاهرة، مصر",
    "Cairo": "القاهرة",
    "Egypt": "مصر",
    "Giza": "الجيزة",
    "Alexandria": "الإسكندرية",
  };
  return map[val] || val;
};

// الحقول اللي ما بنترجمهاش
const KEEP_ORIGINAL = ["email", "fullName", "bloodType"];

const PersonalInfo = () => {
  const { t, lang } = useLang();
  const isAr = lang === "ar";

  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    photo: null,
    patientId: "123456",
    fullName: "Jana Mohamed",
    gender: "Female",
    birthDate: "01/01/2000",
    email: "jana@email.com",
    phone: "01012345678",
    address: "Cairo, Egypt",
    bloodType: "O+",
    height: "170 cm",
    weight: "65 kg",
    ssn: "123-45-6789",
    age: "24"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleEdit = () => {
    if (isEditing) setShowModal(true);
    else setIsEditing(true);
  };

  const validateData = () => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    const phoneRegex = /^[0-9]{10,15}$/;
    const ssnRegex = /^[0-9]{3}-[0-9]{2}-[0-9]{4}$/;
    if (!emailRegex.test(formData.email))  { alert(isAr ? "بريد إلكتروني غير صالح!" : "Invalid Email!");        return false; }
    if (!phoneRegex.test(formData.phone))  { alert(isAr ? "رقم هاتف غير صالح!"      : "Invalid Phone number!"); return false; }
    if (!ssnRegex.test(formData.ssn))      { alert(isAr ? "الرقم القومي غير صالح!"  : "Invalid SSN!");          return false; }
    return true;
  };

  const confirmSave = () => {
    if (validateData()) {
      setIsEditing(false);
      setShowModal(false);
    }
  };

  const fieldIcons = {
    patientId: "fa-id-badge", fullName: "fa-user", gender: "fa-venus-mars",
    birthDate: "fa-birthday-cake", email: "fa-envelope", phone: "fa-phone",
    address: "fa-map-marker-alt", bloodType: "fa-tint", height: "fa-ruler-vertical",
    weight: "fa-weight", ssn: "fa-id-card", age: "fa-calendar"
  };

  // تحويل القيمة حسب نوع الحقل
  const displayValue = (key, value) => {
    if (!isAr) return value;
    if (KEEP_ORIGINAL.includes(key)) return value;           // ما بنترجمش
    if (key === "gender")    return genderAr(value);
    if (key === "birthDate") return convertDateAr(value);
    if (key === "address")   return addressAr(value);
    if (ARABIC_NUM_FIELDS.includes(key)) return toArabicNums(value);
    return value;
  };

  return (
    <div className="profile-container">

      <div className="top-section">
        <h2>{t.personalInfoTitle}</h2>
        <button className="edit-btn" onClick={toggleEdit}>
          {isEditing ? t.save : t.edit}
        </button>
      </div>
      <div className="title-line"></div>

      <div className="profile-content">
        {/* Image */}
        <div className="profile-image">
          <img src={formData.photo || defaultUser} alt="user" />
          {isEditing && (
            <label className="upload-photo">
              {t.changePhoto}
              <input
                type="file" accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setFormData({ ...formData, photo: URL.createObjectURL(file) });
                }}
                hidden
              />
            </label>
          )}
        </div>

        {/* Info */}
        <div className="profile-info">
          {Object.entries(formData)
            .filter(([key]) => key !== "photo")
            .map(([key, value]) => (
              <div className="info-row" key={key}>
                <label className="label-with-icon">
                  <span className="label-icon">
                    <i className={`fa ${fieldIcons[key]}`}></i>
                  </span>
                  {t.fieldLabels[key] || key}
                </label>
                <input
                  type="text"
                  name={key}
                  value={isEditing ? value : displayValue(key, value)}
                  onChange={handleChange}
                  readOnly={!isEditing}
                  dir={isAr && !KEEP_ORIGINAL.includes(key) ? "rtl" : "ltr"}
                />
              </div>
            ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p>{t.saveChanges}</p>
            <button className="save-btn" onClick={confirmSave}>{t.yes}</button>
            <button className="cancel-btn" onClick={() => setShowModal(false)}>{t.no}</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalInfo;
