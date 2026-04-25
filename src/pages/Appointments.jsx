// import React from "react";
// import { useState } from "react";
// import "./appointments.css";
// import doctor from "../images/doctor.jpg";
// import doc from "../images/doc.jpg";
// import { useLang } from "../context/LanguageContext";

// const toArabicNums = (str) =>
//   String(str).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// const monthsAr = {
//   Jan: "يناير", Feb: "فبراير", Mar: "مارس", Apr: "أبريل",
//   May: "مايو",  Jun: "يونيو", Jul: "يوليو", Aug: "أغسطس",
//   Sep: "سبتمبر", Oct: "أكتوبر", Nov: "نوفمبر", Dec: "ديسمبر"
// };

// export default function Appointments() {
//   const { t, lang } = useLang();
//   const isAr = lang === "ar";

//   const [appointments, setAppointments] = useState([
//     { id: 1, monthKey: "Mar", date: "25", year: "2026", doctorKey: "Dr. Layla",  specKey: "labResults",    img: doc    },
//     { id: 2, monthKey: "Apr", date: "10", year: "2026", doctorKey: "Dr. Karim",  specKey: "routineCheckup", img: doctor },
//     { id: 3, monthKey: "May", date: "16", year: "2026", doctorKey: "Dr. Sara",   specKey: "followUp",      img: doc    },
//     { id: 4, monthKey: "today", date: "24", year: "2026", doctorKey: "Dr. Ahmed", specKey: "hypertension", img: doctor },
//   ]);

//   // حالة modal التأكيد
//   const [confirmId, setConfirmId] = useState(null);

//   const colors = [
//     "linear-gradient(135deg, #24487D, #4a90e2)",
//     "linear-gradient(135deg, #445A82, #a7a5b3)",
//     "linear-gradient(135deg, #2966A2, #6885a2)",
//     "linear-gradient(135deg, #4b5462, #5e5887)"
//   ];

//   const getSpec = (key) => ({
//     labResults: t.labResults,
//     routineCheckup: t.routineCheckup,
//     followUp: t.followUp,
//     hypertension: t.hypertension,
//   })[key] || key;

//   // عرض الشهر: عربي أو انجليزي
//   const getMonth = (key) => {
//     if (key === "today") return t.today;
//     return isAr ? (monthsAr[key] || key) : key;
//   };

//   // عرض السنة + اليوم بالأرقام العربية لو عربي
//   const fmtNum = (n) => isAr ? toArabicNums(n) : n;

//   const handleCancelClick = (id) => setConfirmId(id);

//   const confirmCancel = () => {
//     setAppointments(appointments.filter(a => a.id !== confirmId));
//     setConfirmId(null);
//   };

//   const dismissCancel = () => setConfirmId(null);

//   return (
//     <div className="appointments-container">
//       <h1 className="appointments-title">{t.appointmentsTitle}</h1>

//       {appointments.map((app, index) => (
//         <div className="appointment-card" key={app.id}>
//           <div
//             className="date-box"
//             style={{
//               background: app.monthKey === "today"
//                 ? "linear-gradient(135deg, #4b5462, #776a9b)"
//                 : colors[index % colors.length]
//             }}
//           >
//             <p>{getMonth(app.monthKey)}</p>
//             <h3>{fmtNum(app.date)}</h3>
//             <span>{fmtNum(app.year)}</span>
//           </div>

//           <img src={app.img} alt="doctor" className="doctor-img" />
//           <div className="vertical-line"></div>

//           <div className="doctor-info">
//             <h3>{app.doctorKey}</h3>
//             <p>{getSpec(app.specKey)}</p>
//           </div>

//           <button
//             className="cancel-btn"
//             onClick={() => handleCancelClick(app.id)}
//           >
//             {t.cancel}
//           </button>
//         </div>
//       ))}

//       {/* Confirmation Modal */}
//       {confirmId !== null && (
//         <div className="confirm-overlay">
//           <div className="confirm-modal">
//             <div className="confirm-icon">🗓️</div>
//             <h3>{isAr ? "تأكيد الإلغاء" : "Confirm Cancellation"}</h3>
//             <p>{isAr ? "هل أنت متأكد أنك تريد إلغاء هذا الموعد؟" : "Are you sure you want to cancel this appointment?"}</p>
//             <div className="confirm-actions">
//               <button className="confirm-yes" onClick={confirmCancel}>
//                 {isAr ? "نعم، إلغاء" : "Yes, Cancel"}
//               </button>
//               <button className="confirm-no" onClick={dismissCancel}>
//                 {isAr ? "لا، رجوع" : "No, Go Back"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }







import React, { useState } from "react";
import "./appointments.css";
import doctor from "../images/doctor.jpg";
import doc from "../images/doc.jpg";
import { useLang } from "../context/LanguageContext";

const toArabicNums = (str) =>
  String(str).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

const monthsAr = {
  Jan: "يناير", Feb: "فبراير", Mar: "مارس", Apr: "أبريل",
  May: "مايو",  Jun: "يونيو", Jul: "يوليو", Aug: "أغسطس",
  Sep: "سبتمبر", Oct: "أكتوبر", Nov: "نوفمبر", Dec: "ديسمبر"
};

export default function Appointments() {
  const { t, lang } = useLang();
  const isAr = lang === "ar";

  const [appointments, setAppointments] = useState([
    { id: 1, monthKey: "Mar", date: "25", year: "2026", doctorKey: "layla",  specKey: "labResults",    img: doc    },
    { id: 2, monthKey: "Apr", date: "10", year: "2026", doctorKey: "karim",  specKey: "routineCheckup", img: doctor },
    { id: 3, monthKey: "May", date: "16", year: "2026", doctorKey: "sara",   specKey: "followUp",      img: doc    },
    { id: 4, monthKey: "today", date: "24", year: "2026", doctorKey: "ahmed", specKey: "hypertension", img: doctor },
  ]);

  const [confirmId, setConfirmId] = useState(null);

  const colors = [
    "linear-gradient(135deg, #24487D, #4a90e2)",
    "linear-gradient(135deg, #445A82, #a7a5b3)",
    "linear-gradient(135deg, #2966A2, #6885a2)",
    "linear-gradient(135deg, #4b5462, #5e5887)"
  ];

  const getSpec = (key) => ({
    labResults: t.labResults,
    routineCheckup: t.routineCheckup,
    followUp: t.followUp,
    hypertension: t.hypertension,
  })[key] || key;

  // ✅ اسم الدكتور حسب اللغة
  const getDoctor = (key) => ({
    layla: isAr ? "د. ليلى" : "Dr. Layla",
    karim: isAr ? "د. كريم" : "Dr. Karim",
    sara:  isAr ? "د. سارة" : "Dr. Sara",
    ahmed: isAr ? "د. أحمد" : "Dr. Ahmed",
  })[key] || key;

  const getMonth = (key) => {
    if (key === "today") return t.today;
    return isAr ? (monthsAr[key] || key) : key;
  };

  const fmtNum = (n) => isAr ? toArabicNums(n) : n;

  const handleCancelClick = (id) => setConfirmId(id);

  const confirmCancel = () => {
    setAppointments(appointments.filter(a => a.id !== confirmId));
    setConfirmId(null);
  };

  const dismissCancel = () => setConfirmId(null);

  return (
    <div
      className="appointments-container"
      dir={isAr ? "rtl" : "ltr"}   // ✅ RTL دعم العربي
    >
      <h1 className="appointments-title">{t.appointmentsTitle}</h1>

      {appointments.map((app, index) => (
        <div className="appointment-card" key={app.id}>
          <div
            className="date-box"
            style={{
              background: app.monthKey === "today"
                ? "linear-gradient(135deg, #4b5462, #776a9b)"
                : colors[index % colors.length]
            }}
          >
            <p>{getMonth(app.monthKey)}</p>
            <h3>{fmtNum(app.date)}</h3>
            <span>{fmtNum(app.year)}</span>
          </div>

          <img src={app.img} alt="doctor" className="doctor-img" />
          <div className="vertical-line"></div>

          <div className="doctor-info">
            <h3>{getDoctor(app.doctorKey)}</h3> {/* ✅ هنا التعديل */}
            <p>{getSpec(app.specKey)}</p>
          </div>

          <button
            className="cancel-btn"
            onClick={() => handleCancelClick(app.id)}
          >
            {t.cancel}
          </button>
        </div>
      ))}

      {confirmId !== null && (
        <div className="confirm-overlay">
          <div className="confirm-modal">
            <div className="confirm-icon">🗓️</div>
            <h3>{isAr ? "تأكيد الإلغاء" : "Confirm Cancellation"}</h3>
            <p>
              {isAr
                ? "هل أنت متأكد أنك تريد إلغاء هذا الموعد؟"
                : "Are you sure you want to cancel this appointment?"}
            </p>
            <div className="confirm-actions">
              <button className="confirm-yes" onClick={confirmCancel}>
                {isAr ? "نعم، إلغاء" : "Yes, Cancel"}
              </button>
              <button className="confirm-no" onClick={dismissCancel}>
                {isAr ? "لا، رجوع" : "No, Go Back"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
