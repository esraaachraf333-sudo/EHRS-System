

// import React, { useEffect } from "react";
// import "./booking.css";
// import {
//   FaMapMarkerAlt, FaStethoscope, FaUserMd,
//   FaCalendarAlt, FaFileAlt, FaPlusCircle
// } from "react-icons/fa";
// import { useLang } from "../context/LanguageContext";

// export default function Booking() {
//   const { t, lang } = useLang();

//   // ✅ يخلي الصفحة RTL لما عربي
//   useEffect(() => {
//     document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
//     document.documentElement.lang = lang;
//   }, [lang]);

//   // ✅ داتا الدكاترة bilingual
//   const doctors = [
//     {
//       name: {
//         en: "Dr. Ahmed",
//         ar: "د. أحمد"
//       }
//     },
//     {
//       name: {
//         en: "Dr. Sara",
//         ar: "د. سارة"
//       }
//     }
//   ];

//   return (
//     <div className="booking-container">
      
//       {/* ✅ العنوان يمين في العربي */}
//       <h1 className="page-title" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
//         {t.bookingTitle}
//       </h1>

//       <div className="title-line"></div>

//       <h2 className="booking-title" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
//         <FaPlusCircle className="title-icon" />
//         {t.bookNewAppointment}
//       </h2>

//       <p className="booking-subtitle" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
//         {t.bookingSubtitle}
//       </p>

//       <div className="booking-card">

//         <div className="form-group">
//           <FaMapMarkerAlt className="icon" />
//           <select>
//             <option value="">{t.selectArea}</option>
//             {t.areas.map((a, i) => <option key={i}>{a}</option>)}
//           </select>
//         </div>

//         <div className="form-group">
//           <FaStethoscope className="icon" />
//           <select>
//             <option value="">{t.selectSpecialty}</option>
//             {t.specialties.map((s, i) => <option key={i}>{s}</option>)}
//           </select>
//         </div>

//         {/* ✅ الدكتور bilingual */}
//         <div className="form-group">
//           <FaUserMd className="icon" />
//           <select>
//             <option value="">{t.selectDoctor}</option>
//             {doctors.map((doc, i) => (
//               <option key={i}>
//                 {doc.name[lang]}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="form-group">
//           <FaCalendarAlt className="icon" />
//           <input type="date" />
//         </div>

//         <div className="form-group">
//           <FaFileAlt className="icon" />
//           <select>
//             <option value="">{t.reasonForVisit}</option>
//             {t.visitReasons.map((r, i) => <option key={i}>{r}</option>)}
//           </select>
//         </div>

//         <button className="book-btn">
//           {t.bookAppointment}
//         </button>

//       </div>
//     </div>
//   );
// }







import React, { useEffect, useState } from "react";
import "./booking.css";
import {
  FaMapMarkerAlt, FaStethoscope, FaUserMd,
  FaCalendarAlt, FaFileAlt, FaPlusCircle
} from "react-icons/fa";
import { useLang } from "../context/LanguageContext";

export default function Booking() {
  const { t, lang } = useLang();

  // ✅ يخلي الصفحة RTL لما عربي
  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  // ✅ state للتحكم في نوع الانبوت
  const [dateType, setDateType] = useState("text");

  // ✅ داتا الدكاترة bilingual
  const doctors = [
    {
      name: {
        en: "Dr. Ahmed",
        ar: "د. أحمد"
      }
    },
    {
      name: {
        en: "Dr. Sara",
        ar: "د. سارة"
      }
    }
  ];

  return (
    <div className="booking-container">
      
      <h1 className="page-title" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
        {t.bookingTitle}
      </h1>

      <div className="title-line"></div>

      <h2 className="booking-title" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
        <FaPlusCircle className="title-icon" />
        {t.bookNewAppointment}
      </h2>

      <p className="booking-subtitle" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
        {t.bookingSubtitle}
      </p>

      <div className="booking-card">

        <div className="form-group">
          <FaMapMarkerAlt className="icon" />
          <select>
            <option value="">{t.selectArea}</option>
            {t.areas.map((a, i) => <option key={i}>{a}</option>)}
          </select>
        </div>

        <div className="form-group">
          <FaStethoscope className="icon" />
          <select>
            <option value="">{t.selectSpecialty}</option>
            {t.specialties.map((s, i) => <option key={i}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <FaUserMd className="icon" />
          <select>
            <option value="">{t.selectDoctor}</option>
            {doctors.map((doc, i) => (
              <option key={i}>
                {doc.name[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ التعديل هنا */}
        <div className="form-group">
          <FaCalendarAlt className="icon" />
          <input
            type={dateType}
            placeholder={lang === "ar" ? "اختر التاريخ" : "Select Date"}
            onFocus={() => setDateType("date")}
            onBlur={(e) => {
              if (!e.target.value) {
                setDateType("text");
              }
            }}
          />
        </div>

        <div className="form-group">
          <FaFileAlt className="icon" />
          <select>
            <option value="">{t.reasonForVisit}</option>
            {t.visitReasons.map((r, i) => <option key={i}>{r}</option>)}
          </select>
        </div>

        <button className="book-btn">
          {t.bookAppointment}
        </button>

      </div>
    </div>
  );
}
