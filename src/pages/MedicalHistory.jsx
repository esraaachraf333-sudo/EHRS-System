

// import React, { useState } from "react";
// import "./medicalHistory.css";
// import { FaCalendar } from "react-icons/fa";
// import photo from "../images/photo.jpg";
// import doctor from "../images/doctor.jpg";
// import { useLang } from "../context/LanguageContext";

// export default function MedicalHistory() {
//   const { t, lang } = useLang();

//   const [selectedDiseases, setSelectedDiseases] = useState([]);
//   const [selectedAllergies, setSelectedAllergies] = useState([]);

//   const handleSelect = (setter) => (e) => {
//     const value = e.target.value;
//     if (!value) return;
//     setter((prev) => (prev.includes(value) ? prev : [...prev, value]));
//     e.target.value = "";
//   };

//   const removeTag = (setter, value) => {
//     setter((prev) => prev.filter((item) => item !== value));
//   };

//   return (
//     <div className="layout" dir={lang === "ar" ? "rtl" : "ltr"}>
//       <div className="content">

//         {/* Top */}
//         <div className="top-bar">
//           <h2 className="page-title">{t.medicalHistoryTitle}</h2>
//           <div className="user-info">
//   <img src={photo} alt="user" />

//   <div>
//     <p>{lang === "ar" ? "جني محمد" : "Jana Mo"}</p>

//     <span>
//       {lang === "ar" ? "رقم المريض: PT-٠٠١٤" : "PT-0014"}
//     </span>
//   </div>
// </div>
//         </div>

//         {/* Chronic Diseases */}
//         <div className="card">
//           <h4>{t.chronicDiseases}</h4>
//           <select onChange={handleSelect(setSelectedDiseases)} defaultValue="">
//             <option value="" disabled>{t.selectDisease}</option>
//             {t.diseasesList.map((d, i) => (
//               <option key={i} value={d}>{d}</option>
//             ))}
//           </select>

//           <div className="tags">
//             {selectedDiseases.map((d, i) => (
//               <span key={i} className="tag">
//                 {d}
//                 <button
//                   className="tag-remove"
//                   onClick={() => removeTag(setSelectedDiseases, d)}
//                 >
//                   ×
//                 </button>
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Allergies */}
//         <div className="card">
//           <h4>{t.allergies}</h4>
//           <select onChange={handleSelect(setSelectedAllergies)} defaultValue="">
//             <option value="" disabled>{t.selectAllergy}</option>
//             {t.allergiesList.map((a, i) => (
//               <option key={i} value={a}>{a}</option>
//             ))}
//           </select>

//           <div className="tags">
//             {selectedAllergies.map((a, i) => (
//               <span key={i} className="tag">
//                 {a}
//                 <button
//                   className="tag-remove"
//                   onClick={() => removeTag(setSelectedAllergies, a)}
//                 >
//                   ×
//                 </button>
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Surgeries */}
//         <div className="card surgery">
//           <h4>{t.surgeries}</h4>

//           <div className="inner-card">
//             <div className="surgery-doctor">
//               <img src={doctor} alt="doctor" />
//               <div>
//                 <h5>{lang === "ar" ? "د. أحمد" : "Dr. Ahmed"}</h5>
//                 <span>{lang === "ar" ? "جراح" : "Surgeon"}</span>
//               </div>
//             </div>

//             <h5>
//               {lang === "ar"
//                 ? "استئصال جزء من القولون"
//                 : "Partial colectomy"}
//             </h5>

//             <p className="date">
//               <FaCalendar />{" "}
//               {lang === "ar"
//                 ? "تاريخ العملية: 15 يونيو 2017"
//                 : "Surgery Date June 15, 2017"}
//             </p>

//             <p className="notes-title">
//               {lang === "ar" ? "ملاحظات العملية" : "Surgery Notes"}
//             </p>

//             <p>
//               {lang === "ar"
//                 ? "إزالة جزء من القولون بسبب التهاب الرتج المتكرر."
//                 : "Removal of a portion of the colon due to recurrent diverticulitis."}
//             </p>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }











import React, { useState } from "react";
import "./medicalHistory.css";
import { FaCalendar } from "react-icons/fa";
import photo from "../images/photo.jpg";
import doctor from "../images/doctor.jpg";
import { useLang } from "../context/LanguageContext";

// Diseases & Allergies
const chronicDiseases = [
  "Diabetes - السكري",
  "Hypertension - ارتفاع ضغط الدم",
  "Heart Disease - أمراض القلب",
  "Asthma - الربو",
  "Cancer - السرطان",
  "Depression - الاكتئاب",
  "Coronary Artery Disease - مرض الشرايين التاجية",
  "Heart Failure - فشل القلب",
  "Chronic Obstructive Pulmonary Disease - الانسداد الرئوي المزمن",
  "Chronic Kidney Disease - أمراض الكلى المزمنة",
  "Chronic Liver Disease - أمراض الكبد المزمنة",
  "Liver Cirrhosis - تليف الكبد",
  "Epilepsy - الصرع",
  "Thyroid Disorder - اضطرابات الغدة الدرقية",
  "Hyperthyroidism - فرط نشاط الغدة الدرقية",
  "Hypothyroidism - قصور الغدة الدرقية",
  "Hyperlipidemia - ارتفاع الكوليسترول",
  "Rheumatoid Arthritis - التهاب المفاصل الروماتويدي",
  "Osteoporosis - هشاشة العظام",
  "Anxiety Disorder - اضطراب القلق",
  "Systemic Lupus Erythematosus - الذئبة الحمراء",
  "Chronic Anemia - فقر الدم المزمن",
  "Parkinson's Disease - مرض باركنسون",
  "Alzheimer's Disease - مرض الزهايمر",
  "Other - أخرى",
];

const allergies = [
  "Penicillin - البنسلين",
  "Aspirin - الأسبرين",
  "Dust - الغبار",
  "Milk - الحليب",
  "Peanuts - الفول السوداني",
  "Perfume - العطور",
  "Antibiotics Allergy - حساسية المضادات الحيوية",
  "Ibuprofen Allergy - حساسية الإيبوبروفين",
  "Sulfa Drugs Allergy - حساسية أدوية السلفا",
  "Tree Nuts Allergy - حساسية المكسرات الشجرية",
  "Egg Allergy - حساسية البيض",
  "Fish Allergy - حساسية السمك",
  "Shellfish Allergy - حساسية المحار",
  "Wheat Allergy - حساسية القمح",
  "Soy Allergy - حساسية الصويا",
  "Pollen Allergy - حساسية حبوب اللقاح",
  "Pet Dander Allergy - حساسية وبر الحيوانات",
  "Mold Allergy - حساسية العفن",
  "Latex Allergy - حساسية اللاتكس",
  "Insect Sting Allergy - حساسية لسعات الحشرات",
  "Sun Allergy - حساسية الشمس",
  "Other - أخرى",
];

export default function MedicalHistory() {
  const { t, lang } = useLang();

  const [selectedDiseases, setSelectedDiseases] = useState([]);
  const [selectedAllergies, setSelectedAllergies] = useState([]);

  // ✅ Modal state
  const [showModal, setShowModal] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);

  const handleSelect = (setter) => (e) => {
    const value = e.target.value;
    if (!value) return;
    setter((prev) => (prev.includes(value) ? prev : [...prev, value]));
    e.target.value = "";
  };

  // افتح المودال
  const confirmRemove = (setter, value) => {
    setPendingDelete({ setter, value });
    setShowModal(true);
  };

  // تأكيد الحذف
  const handleConfirmDelete = () => {
    if (!pendingDelete) return;

    const { setter, value } = pendingDelete;

    setter((prev) => prev.filter((item) => item !== value));

    setShowModal(false);
    setPendingDelete(null);
  };

  // إلغاء
  const handleCancel = () => {
    setShowModal(false);
    setPendingDelete(null);
  };

  return (
    <div className="layout" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="content">

        {/* Top */}
        <div className="top-bar">
          <h2 className="page-title">{t.medicalHistoryTitle}</h2>

          <div className="user-info">
            <img src={photo} alt="user" />
            <div>
              <p>{lang === "ar" ? "جني محمد" : "Jana Mo"}</p>
              <span>
                {lang === "ar" ? "رقم المريض: PT-٠٠١٤" : "PT-0014"}
              </span>
            </div>
          </div>
        </div>

        {/* Diseases */}
        <div className="card">
          <h4>{t.chronicDiseases}</h4>

          <select onChange={handleSelect(setSelectedDiseases)} defaultValue="">
            <option value="" disabled>{t.selectDisease}</option>
            {chronicDiseases.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}
          </select>

          <div className="tags">
            {selectedDiseases.map((d, i) => (
              <span key={i} className="tag">
                {d}
                <button
                  className="tag-remove"
                  onClick={() => confirmRemove(setSelectedDiseases, d)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div className="card">
          <h4>{t.allergies}</h4>

          <select onChange={handleSelect(setSelectedAllergies)} defaultValue="">
            <option value="" disabled>{t.selectAllergy}</option>
            {allergies.map((a, i) => (
              <option key={i} value={a}>{a}</option>
            ))}
          </select>

          <div className="tags">
            {selectedAllergies.map((a, i) => (
              <span key={i} className="tag">
                {a}
                <button
                  className="tag-remove"
                  onClick={() => confirmRemove(setSelectedAllergies, a)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* ===== MODAL ===== */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>
                {lang === "ar"
                  ? "تأكيد الحذف"
                  : "Confirm Delete"}
              </h3>

              <p>
                {lang === "ar"
                  ? "هل أنت متأكد من أنك تريد حذف هذا العنصر؟"
                  : "Are you sure you want to delete this item?"}
              </p>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={handleCancel}>
                  {lang === "ar" ? "إلغاء" : "Cancel"}
                </button>

                <button className="delete-btn" onClick={handleConfirmDelete}>
                  {lang === "ar" ? "حذف" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Surgeries */}
        <div className="card surgery">
          <h4>{t.surgeries}</h4>

          <div className="inner-card">
            <div className="surgery-doctor">
              <img src={doctor} alt="doctor" />
              <div>
                <h5>{lang === "ar" ? "د. أحمد" : "Dr. Ahmed"}</h5>
                <span>{lang === "ar" ? "جراح" : "Surgeon"}</span>
              </div>
            </div>

            <h5>
              {lang === "ar"
                ? "استئصال جزء من القولون"
                : "Partial colectomy"}
            </h5>

            <p className="date">
              <FaCalendar />{" "}
              {lang === "ar"
                ? "تاريخ العملية: 15 يونيو 2017"
                : "Surgery Date June 15, 2017"}
            </p>

            <p className="notes-title">
              {lang === "ar" ? "ملاحظات العملية" : "Surgery Notes"}
            </p>

            <p>
              {lang === "ar"
                ? "إزالة جزء من القولون بسبب التهاب الرتج المتكرر."
                : "Removal of a portion of the colon due to recurrent diverticulitis."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}


