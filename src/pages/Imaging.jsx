// import React, { useState } from "react";
// import "./Imaging.css";
// import doctor from "../images/doctor.jpg";
// import Xray from "../images/x-ray.jpg";
// import X from "../images/x.jpg";
// import { FaSearch } from "react-icons/fa";
// import { useLang } from "../context/LanguageContext";

// const Imaging = () => {
//   const { t } = useLang();
//   const [search, setSearch] = useState("");

//   const imagingData = [
//     { id: 1, image: Xray, date: "April 23, 2024" },
//     { id: 2, image: X,    date: "Feb 12, 2024"   },
//   ];

//   const filteredData = imagingData.filter(item =>
//     item.date.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="imaging-container">

//       {/* Title + Doctor Info Row */}
//       <div className="imaging-top-row">
//         <div className="imaging-left-col">
//           <h2 className="page-title">{t.imagingTitle}</h2>
//           {/* Doctor Info - small, left aligned */}
//           <div className="patient-info-img">
//             <img src={doctor} alt="doctor" />
//             <div>
//               <h4>Dr Ahmed</h4>
//               <p>{t.cardiologist}</p>
//             </div>
//           </div>
//         </div>

//         {/* Search Bar - right side */}
//         <div className="search-box">
//           <input
//             type="text"
//             placeholder={t.search}
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <button className="search-btn"><FaSearch /></button>
//         </div>
//       </div>

//       {/* Cards */}
//       {filteredData.map((item) => (
//         <div className="imaging-card" key={item.id}>
//           <div className="image-box">
//             <img src={item.image} alt="scan" />
//           </div>
//           <div className="content-box">
//             <div className="card-header-box">
//               <div className="card-header">
//                 <h5>{t.clinicalNotes}</h5>
//                 <span>{item.date}</span>
//               </div>
//             </div>
//             <input type="text" placeholder="............................." className="notes-input" />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Imaging;








// import React, { useState } from "react";
// import "./Imaging.css";
// import doctor from "../images/doctor.jpg";
// import Xray from "../images/x-ray.jpg";
// import X from "../images/x.jpg";
// import { FaSearch } from "react-icons/fa";
// import { useLang } from "../context/LanguageContext";

// const Imaging = () => {
//   const { t, lang } = useLang();
//   const [search, setSearch] = useState("");

//   // 🔥 فورمات التاريخ عربي / إنجليزي
//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString(
//       lang === "ar" ? "ar-EG" : "en-US",
//       {
//         year: "numeric",
//         month: "long",
//         day: "numeric",
//       }
//     );
//   };

//   const imagingData = [
//     { id: 1, image: Xray, date: "2024-04-23" },
//     { id: 2, image: X,    date: "2024-02-12" },
//   ];

//   const filteredData = imagingData.filter(item =>
//     formatDate(item.date).toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="imaging-container" dir={lang === "ar" ? "rtl" : "ltr"}>

//       {/* Title + Doctor Info Row */}
//       <div className="imaging-top-row">
//         <div className="imaging-left-col">
//           <h2 className="page-title">{t.imagingTitle}</h2>

//           {/* Doctor Info */}
//           <div className="patient-info-img">
//             <img src={doctor} alt="doctor" />
//             <div>
//               <h4>{lang === "ar" ? "د. أحمد" : "Dr Ahmed"}</h4>
//               <p>{t.cardiologist}</p>
//             </div>
//           </div>
//         </div>

//         {/* Search */}
//         <div className="search-box">
//           <input
//             type="text"
//             placeholder={t.search}
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <button className="search-btn"><FaSearch /></button>
//         </div>
//       </div>

//       {/* Cards */}
//       {filteredData.map((item) => (
//         <div className="imaging-card" key={item.id}>
//           <div className="image-box">
//             <img src={item.image} alt="scan" />
//           </div>

//           <div className="content-box">
//             <div className="card-header-box">
//               <div className="card-header">
//                 <h5>{t.clinicalNotes}</h5>
//                 <span>{formatDate(item.date)}</span>
//               </div>
//             </div>

//             <input
//               type="text"
//               placeholder="............................."
//               className="notes-input"
//             />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Imaging;















import React, { useState } from "react";
import "./Imaging.css";
import doctor from "../images/doctor.jpg";
import Xray from "../images/x-ray.jpg";
import X from "../images/x.jpg";
import { FaSearch } from "react-icons/fa";
import { useLang } from "../context/LanguageContext";

const Imaging = () => {
  const { t, lang } = useLang();
  const [search, setSearch] = useState("");

  // بيانات مبدئية (هتيجي من API بعدين)
  const [imagingData] = useState([
    { id: 1, image: Xray, date: "2024-04-23", notes: "" },
    { id: 2, image: X, date: "2024-02-12", notes: "" },
  ]);

  // فورمات التاريخ
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString(
      lang === "ar" ? "ar-EG" : "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  const filteredData = imagingData.filter((item) =>
    formatDate(item.date).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="imaging-container" dir={lang === "ar" ? "rtl" : "ltr"}>

      {/* Top Section */}
      <div className="imaging-top-row">
        <div className="imaging-left-col">
          <h2 className="page-title">{t.imagingTitle}</h2>

          <div className="patient-info-img">
            <img src={doctor} alt="doctor" />
            <div>
              <h4>{lang === "ar" ? "د. أحمد" : "Dr Ahmed"}</h4>
              <p>{t.cardiologist}</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder={t.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="search-btn">
            <FaSearch />
          </button>
        </div>
      </div>

      {/* Cards */}
      {filteredData.map((item) => (
        <div className="imaging-card" key={item.id}>
          <div className="image-box">
            <img src={item.image} alt="scan" />
          </div>

          <div className="content-box">
            <div className="card-header-box">
              <div className="card-header">
                <h5>{t.clinicalNotes}</h5>
                <span>{formatDate(item.date)}</span>
              </div>
            </div>

            {/* Clinical Notes (READ ONLY) */}
            <input
              type="text"
              value={item.notes}
              readOnly
              placeholder=".........."
              className="notes-input"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Imaging;
