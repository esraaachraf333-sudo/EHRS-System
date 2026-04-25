// import React, { useState } from "react";
// import "./prescription.css";
// import { FaDownload } from "react-icons/fa";
// import doctor from "../images/doctor.jpg";
// import { useLang } from "../context/LanguageContext";

// const toArabicNums = (str) =>
//   String(str).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// const monthsAr = {
//   "01": "يناير", "02": "فبراير", "03": "مارس", "04": "أبريل",
//   "05": "مايو",  "06": "يونيو", "07": "يوليو", "08": "أغسطس",
//   "09": "سبتمبر","10": "أكتوبر","11": "نوفمبر","12": "ديسمبر"
// };

// // تحويل 2026-04-20  →  ٢٠ أبريل ٢٠٢٦
// const formatDateAr = (dateStr) => {
//   const [y, m, d] = dateStr.split("-");
//   return `${toArabicNums(d)} ${monthsAr[m]} ${toArabicNums(y)}`;
// };

// const Prescriptions = () => {
//   const { t, lang } = useLang();
//   const isAr = lang === "ar";
//   const [activeTab, setActiveTab] = useState("active");
//   const [pdfFiles, setPdfFiles] = useState({});

//   const data = [
//     { id: 1, doctor: "Dr. Ahmed Ali",    specKey: "cardiologist",  date: "2026-04-20" },
//     { id: 2, doctor: "Dr. Sara Mohamed", specKey: "dermatologist", date: "2026-01-10" },
//   ];

//   const today = new Date();
//   const getDays = (d) => (today - new Date(d)) / (1000 * 60 * 60 * 24);

//   const activeData = data.filter(item => getDays(item.date) <= 30);
//   const pastData   = data.filter(item => getDays(item.date) > 30);
//   const currentData = activeTab === "active" ? activeData : pastData;

//   const getSpec = (key) => ({ cardiologist: t.cardiologist, dermatologist: t.dermatologist })[key] || key;

//   const handleFileChange = (e, id) => {
//     const file = e.target.files[0];
//     if (file && file.type === "application/pdf") {
//       setPdfFiles(prev => ({ ...prev, [id]: URL.createObjectURL(file) }));
//     }
//   };

//   const displayDate = (d) => isAr ? formatDateAr(d) : d;

//   return (
//     <div className="prescription-card">
//       <h2 className="page-title">{t.prescriptionsTitle}</h2>
//       <div className="title-line"></div>

//       {/* Tabs */}
//       <div className="tabs">
//         <span className={activeTab === "active" ? "active" : ""} onClick={() => setActiveTab("active")}>
//           {t.active}
//         </span>
//         <span className={activeTab === "past" ? "active" : ""} onClick={() => setActiveTab("past")}>
//           {t.past}
//         </span>
//       </div>
//       <div className="title-line"></div>

//       {currentData.length === 0 && (
//         <p className="empty-msg">{isAr ? "لا توجد وصفات" : "No prescriptions found."}</p>
//       )}

//       {currentData.map((item) => (
//         <div key={item.id} className="prescription-wrapper">
//           <div className="prescription-header">
//             <div className="doctor-info-rx">
//               <img src={doctor} alt="doctor" />
//               <div>
//                 <h4>{item.doctor}</h4>
//                 <p>{getSpec(item.specKey)}</p>
//               </div>
//             </div>
//             <span className="date">{displayDate(item.date)}</span>
//           </div>

//           <div className="prescription-box">
//             {/* Left - PDF */}
//             <div className="left-box">
//               {!pdfFiles[item.id] ? (
//                 <label className="upload-box">
//                   {t.uploadPdf}
//                   <input type="file" accept="application/pdf" onChange={(e) => handleFileChange(e, item.id)} hidden />
//                 </label>
//               ) : (
//                 <>
//                   <iframe src={pdfFiles[item.id]} title="pdf" className="pdf-viewer"></iframe>
//                   <a href={pdfFiles[item.id]} download={`prescription-${item.id}.pdf`}>
//                     <button className="download-btn">
//                       <FaDownload className="download-icon" /> {t.download}
//                     </button>
//                   </a>
//                 </>
//               )}
//             </div>

//             {/* Right - Fields */}
//             <div className="right-box">
//               <div className="input-group">
//                 <label>{isAr ? "الشكوى الرئيسية" : "Chief Complaint"}</label>
//                 <input type="text" />
//               </div>
//               <div className="input-group">
//                 <label>{t.diagnosis}</label>
//                 <input type="text" />
//               </div>
//               <div className="input-group">
//                 <label>{isAr ? "العلاج" : "Treatment"}</label>
//                 <input type="text" />
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Prescriptions;








import React, { useState } from "react";
import "./prescription.css";
import { FaDownload } from "react-icons/fa";
import doctor from "../images/doctor.jpg";
import { useLang } from "../context/LanguageContext";

// أرقام عربي
const toArabicNums = (str) =>
  String(str).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

// شهور عربي
const monthsAr = {
  "01": "يناير", "02": "فبراير", "03": "مارس", "04": "أبريل",
  "05": "مايو", "06": "يونيو", "07": "يوليو", "08": "أغسطس",
  "09": "سبتمبر", "10": "أكتوبر", "11": "نوفمبر", "12": "ديسمبر",
};

// فورمات تاريخ عربي
const formatDateAr = (dateStr) => {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  return `${toArabicNums(d)} ${monthsAr[m]} ${toArabicNums(y)}`;
};

const Prescriptions = () => {
  const { t, lang } = useLang();
  const isAr = lang === "ar";

  const [activeTab, setActiveTab] = useState("active");

  // بيانات static (هتيجي من API بعدين)
  const data = [
    {
      id: 1,
      doctor: { ar: "د. أحمد علي", en: "Dr. Ahmed Ali" },
      specialization: { ar: "طبيب قلب", en: "Cardiologist" },
      date: "2026-04-20",
      pdf: null,
      chiefComplaint: "",
      diagnosis: "",
      treatment: "",
    },
    {
      id: 2,
      doctor: { ar: "د. سارة محمد", en: "Dr. Sara Mohamed" },
      specialization: { ar: "طبيب جلدية", en: "Dermatologist" },
      date: "2026-01-10",
      pdf: null,
      chiefComplaint: "",
      diagnosis: "",
      treatment: "",
    },
  ];

  // تقسيم Active / Past
  const today = new Date();
  const getDays = (d) => (today - new Date(d)) / (1000 * 60 * 60 * 24);

  const activeData = data.filter((item) => getDays(item.date) <= 30);
  const pastData = data.filter((item) => getDays(item.date) > 30);
  const currentData = activeTab === "active" ? activeData : pastData;

  const displayDate = (d) =>
    isAr ? formatDateAr(d) : d;

  return (
    <div className="prescription-card" dir={isAr ? "rtl" : "ltr"}>

      {/* Title */}
      <h2
        className="page-title"
        style={{ textAlign: isAr ? "right" : "left" }}
      >
        {isAr ? "الوصفات الطبية" : t.prescriptionsTitle}
      </h2>

      <div className="title-line"></div>

      {/* Tabs */}
      <div className="tabs">
        <span
          className={activeTab === "active" ? "active" : ""}
          onClick={() => setActiveTab("active")}
        >
          {t.active}
        </span>

        <span
          className={activeTab === "past" ? "active" : ""}
          onClick={() => setActiveTab("past")}
        >
          {t.past}
        </span>
      </div>

      <div className="title-line"></div>

      {/* Empty */}
      {currentData.length === 0 && (
        <p className="empty-msg">
          {isAr ? "لا توجد وصفات" : "No prescriptions found."}
        </p>
      )}

      {/* Cards */}
      {currentData.map((item) => (
        <div key={item.id} className="prescription-wrapper">

          <div className="prescription-header">
            <div className="doctor-info-rx">
              <img src={doctor} alt="doctor" />
              <div>
                <h4>{isAr ? item.doctor.ar : item.doctor.en}</h4>
                <p>
                  {isAr
                    ? item.specialization.ar
                    : item.specialization.en}
                </p>
              </div>
            </div>

            <span className="date">{displayDate(item.date)}</span>
          </div>

          <div className="prescription-box">

            {/* PDF (READ ONLY VIEW) */}
            <div className="left-box">

              {/* مفيش upload خالص */}
              {!item.pdf ? (
                <div className="upload-box disabled-box">
                  {isAr ? "لا يوجد ملف" : "No PDF uploaded"}
                </div>
              ) : (
                <>
                  <iframe
                    src={item.pdf}
                    title="pdf"
                    className="pdf-viewer"
                  ></iframe>

                  <a href={item.pdf} download>
                    <button className="download-btn">
                      <FaDownload /> {t.download}
                    </button>
                  </a>
                </>
              )}
            </div>

            {/* Inputs READ ONLY */}
            <div className="right-box">

              <div className="input-group">
                <label>
                  {isAr ? "الشكوى الرئيسية" : "Chief Complaint"}
                </label>
                <input
                  type="text"
                  value={item.chiefComplaint}
                  readOnly
                />
              </div>

              <div className="input-group">
                <label>{t.diagnosis}</label>
                <input
                  type="text"
                  value={item.diagnosis}
                  readOnly
                />
              </div>

              <div className="input-group">
                <label>{isAr ? "العلاج" : "Treatment"}</label>
                <input
                  type="text"
                  value={item.treatment}
                  readOnly
                />
              </div>

            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default Prescriptions;
