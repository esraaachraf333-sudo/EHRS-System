import { createContext, useContext, useState } from "react";
import React from "react";
export const LanguageContext = createContext();

export const translations = {
  en: {
    // Sidebar
    dashboard: "Dashboard",
    appointments: "Appointments",
    booking: "Booking",
    medicalHistory: "Medical History",
    imaging: "Imaging & Radiology",
    prescriptions: "Prescriptions",
    personalInformation: "Personal Information",

    // Dashboard
    patientDashboard: "Patient Dashboard",
    patientId: "Patient ID",
    logout: "Logout",
    vitalSigns: "Vital Signs",
    temperature: "Temperature",
    heartRate: "Heart Rate",
    bloodPressure: "Blood Pressure",
    oxygenSat: "Oxygen Sat",
    weight: "Weight",
    height: "Height",
    bmi: "BMI",
    bloodType: "Blood Type",
    upcomingAppointment: "Upcoming Appointment",
    todayAt: "Today, at 2:00 PM",
    drAhmed: "Dr. Ahmed",
    viewFullAppointment: "View Full Appointment",
    recentVisits: "Recent Visits",
    date: "Date",
    diagnosis: "Diagnosis",
    notes: "Notes",
    hypertension: "Hypertension",
    bloodPressureHigh: "Blood pressure high",
    diabetes: "Type 2 Diabetes",
    bloodSugarHigh: "Blood sugar high",
    flu: "Flu",
    feverCough: "Fever and cough",

    // Appointments
    appointmentsTitle: "Appointments",
    cancel: "Cancel",
    labResults: "Lab Results Review",
    routineCheckup: "Routine Check-up",
    followUp: "Follow-up",
    today: "Today",

    // Booking
    bookingTitle: "Booking",
    bookNewAppointment: "Book a New Appointment",
    bookingSubtitle: "Select a doctor, pick a date and time to book a new appointment.",
    selectArea: "Select Area",
    selectSpecialty: "Select Specialty",
    selectDoctor: "Select Doctor",
    reasonForVisit: "Reason For Visit",
    bookAppointment: "Book Appointment",
    areas: ["Cairo", "Giza", "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Dakahlia", "Damietta", "Faiyum", "Sharqia", "Gharbia", "Ismailia", "Kafr El Sheikh", "Luxor", "Matruh", "Minya", "Monufia", "New Valley", "North Sinai", "Port Said", "Qalyubia", "Qena", "Red Sea", "Sohag", "South Sinai", "Suez"],
    specialties: ["General Practitioner (GP)", "Pediatrics Specialist", "Pediatric Surgery Specialist", "General Surgery Specialist", "Obstetrics and Gynecology Specialist", "Cardiology Specialist", "Neurology Specialist", "Vascular Specialist", "Chest Specialist (Pulmonology)", "Orthopedic Specialist", "Dermatology Specialist", "Internal Medicine Specialist", "Dentist", "ENT Specialist", "Urology Specialist", "Ophthalmology Specialist", "Rheumatology Specialist"],
    visitReasons: ["Follow-up", "Routine Check-up", "Consultation", "Lab Results Review"],

    // Medical History
    medicalHistoryTitle: "Medical History",
    chronicDiseases: "Chronic Diseases",
    allergies: "Allergies",
    surgeries: "Surgeries",
    selectDisease: "Select Disease",
    selectAllergy: "Select Allergy",
    selectSurgery: "Select Surgery",
    diseasesList: [
      "Diabetes", "Hypertension", "Heart Disease", "Asthma", "Cancer",
      "Depression", "Coronary Artery Disease", "Heart Failure",
      "Chronic Obstructive Pulmonary Disease", "Chronic Kidney Disease",
      "Chronic Liver Disease", "Liver Cirrhosis", "Epilepsy",
      "Thyroid Disorder", "Hyperthyroidism", "Hypothyroidism",
      "Hyperlipidemia", "Rheumatoid Arthritis", "Osteoporosis",
      "Anxiety Disorder", "Systemic Lupus Erythematosus", "Chronic Anemia",
      "Parkinson's Disease", "Alzheimer's Disease", "Other"
    ],
    allergiesList: [
      "Penicillin", "Aspirin", "Dust", "Milk", "Peanuts", "Perfume",
      "Antibiotics Allergy", "Ibuprofen Allergy", "Sulfa Drugs Allergy",
      "Tree Nuts Allergy", "Egg Allergy", "Fish Allergy", "Shellfish Allergy",
      "Wheat Allergy", "Soy Allergy", "Pollen Allergy", "Pet Dander Allergy",
      "Mold Allergy", "Latex Allergy", "Insect Sting Allergy", "Sun Allergy", "Other"
    ],
    surgeriesList: [
      "Appendectomy", "Cholecystectomy", "Coronary Artery Bypass",
      "Hip Replacement", "Knee Replacement", "Spinal Fusion",
      "Cataract Surgery", "Thyroidectomy", "Hysterectomy",
      "Cesarean Section", "Tonsillectomy", "Hernia Repair",
      "Colostomy", "Mastectomy", "Prostatectomy", "Other"
    ],

    // Personal Information
    personalInfoTitle: "Personal Information",
    edit: "Edit",
    save: "Save",
    changePhoto: "Change Photo",
    saveChanges: "Do you want to save changes?",
    yes: "Yes",
    no: "No",
    fieldLabels: {
      patientId: "Patient ID",
      fullName: "Full Name",
      gender: "Gender",
      birthDate: "Birth Date",
      email: "Email",
      phone: "Phone",
      address: "Address",
      bloodType: "Blood Type",
      height: "Height",
      weight: "Weight",
      ssn: "SSN",
      age: "Age"
    },

    // Prescriptions
    prescriptionsTitle: "Prescriptions",
    active: "Active",
    past: "Past",
    cardiologist: "Cardiologist",
    dermatologist: "Dermatologist",
    uploadPdf: "Upload PDF",
    download: "Download",

    // Imaging
    imagingTitle: "Imaging & Radiology",
    search: "Search",
    clinicalNotes: "Clinical Notes",
    patient: "Patient",
  },

  ar: {
    // Sidebar
    dashboard: "لوحة التحكم",
    appointments: "المواعيد",
    booking: "الحجز",
    medicalHistory: "السجل الطبي",
    imaging: "التصوير والأشعة",
    prescriptions: "الوصفات الطبية",
    personalInformation: "المعلومات الشخصية",

    // Dashboard
    patientDashboard: "لوحة تحكم المريض",
    patientId: "رقم المريض",
    logout: "تسجيل الخروج",
    vitalSigns: "العلامات الحيوية",
    temperature: "درجة الحرارة",
    heartRate: "معدل ضربات القلب",
    bloodPressure: "ضغط الدم",
    oxygenSat: "نسبة الأكسجين",
    weight: "الوزن",
    height: "الطول",
    bmi: "مؤشر كتلة الجسم",
    bloodType: "فصيلة الدم",
    upcomingAppointment: "الموعد القادم",
    todayAt: "اليوم، الساعة 2:00 مساءً",
    drAhmed: "د. أحمد",
    viewFullAppointment: "عرض الموعد كاملاً",
    recentVisits: "الزيارات الأخيرة",
    date: "التاريخ",
    diagnosis: "التشخيص",
    notes: "الملاحظات",
    hypertension: "ارتفاع ضغط الدم",
    bloodPressureHigh: "ضغط الدم مرتفع",
    diabetes: "السكري من النوع الثاني",
    bloodSugarHigh: "نسبة السكر في الدم مرتفعة",
    flu: "الإنفلونزا",
    feverCough: "حمى وسعال",

    // Appointments
    appointmentsTitle: "المواعيد",
    cancel: "إلغاء",
    labResults: "مراجعة نتائج المختبر",
    routineCheckup: "فحص روتيني",
    followUp: "متابعة",
    today: "اليوم",

    // Booking
    bookingTitle: "الحجز",
    bookNewAppointment: "حجز موعد جديد",
    bookingSubtitle: "اختر طبيباً وحدد تاريخاً ووقتاً لحجز موعد جديد.",
    selectArea: "اختر المنطقة",
    selectSpecialty: "اختر التخصص",
    selectDoctor: "اختر الطبيب",
    reasonForVisit: "سبب الزيارة",
    bookAppointment: "احجز الموعد",
    areas: ["القاهرة", "الجيزة", "الإسكندرية", "أسوان", "أسيوط", "البحيرة", "بني سويف", "الدقهلية", "دمياط", "الفيوم", "الشرقية", "الغربية", "الإسماعيلية", "كفر الشيخ", "الأقصر", "مطروح", "المنيا", "المنوفية", "الوادي الجديد", "شمال سيناء", "بورسعيد", "القليوبية", "قنا", "البحر الأحمر", "سوهاج", "جنوب سيناء", "السويس"],
    specialties: ["طبيب عام", "أخصائي أطفال", "أخصائي جراحة أطفال", "أخصائي جراحة عامة", "أخصائي نساء وتوليد", "أخصائي قلب", "أخصائي مخ وأعصاب", "أخصائي أوعية دموية", "أخصائي صدر", "أخصائي عظام", "أخصائي جلدية", "أخصائي باطنة", "طبيب أسنان", "أخصائي أنف وأذن وحنجرة", "أخصائي مسالك بولية", "أخصائي عيون", "أخصائي روماتيزم"],
    visitReasons: ["متابعة", "فحص روتيني", "استشارة", "مراجعة نتائج المختبر"],

    // Medical History
    medicalHistoryTitle: "السجل الطبي",
    chronicDiseases: "الأمراض المزمنة",
    allergies: "الحساسية",
    surgeries: "العمليات الجراحية",
    selectDisease: "اختر المرض",
    selectAllergy: "اختر الحساسية",
    selectSurgery: "اختر العملية",
    diseasesList: [
      "السكري", "ارتفاع ضغط الدم", "أمراض القلب", "الربو", "السرطان",
      "الاكتئاب", "مرض الشرايين التاجية", "فشل القلب",
      "الانسداد الرئوي المزمن", "أمراض الكلى المزمنة",
      "أمراض الكبد المزمنة", "تليف الكبد", "الصرع",
      "اضطرابات الغدة الدرقية", "فرط نشاط الغدة الدرقية", "قصور الغدة الدرقية",
      "ارتفاع الكوليسترول", "التهاب المفاصل الروماتويدي", "هشاشة العظام",
      "اضطراب القلق", "الذئبة الحمراء", "فقر الدم المزمن",
      "مرض باركنسون", "مرض الزهايمر", "أخرى"
    ],
    allergiesList: [
      "البنسلين", "الأسبرين", "الغبار", "الحليب", "الفول السوداني", "العطور",
      "حساسية المضادات الحيوية", "حساسية الإيبوبروفين", "حساسية أدوية السلفا",
      "حساسية المكسرات الشجرية", "حساسية البيض", "حساسية السمك", "حساسية المحار",
      "حساسية القمح", "حساسية الصويا", "حساسية حبوب اللقاح", "حساسية وبر الحيوانات",
      "حساسية العفن", "حساسية اللاتكس", "حساسية لسعات الحشرات", "حساسية الشمس", "أخرى"
    ],
    surgeriesList: [
      "استئصال الزائدة الدودية", "استئصال المرارة", "تحويل مسار الشريان التاجي",
      "استبدال مفصل الورك", "استبدال مفصل الركبة", "اندماج العمود الفقري",
      "جراحة الساد", "استئصال الغدة الدرقية", "استئصال الرحم",
      "الولادة القيصرية", "استئصال اللوزتين", "إصلاح الفتق",
      "فغر القولون", "استئصال الثدي", "استئصال البروستاتا", "أخرى"
    ],

    // Personal Information
    personalInfoTitle: "المعلومات الشخصية",
    edit: "تعديل",
    save: "حفظ",
    changePhoto: "تغيير الصورة",
    saveChanges: "هل تريد حفظ التغييرات؟",
    yes: "نعم",
    no: "لا",
    fieldLabels: {
      patientId: "رقم المريض",
      fullName: "الاسم الكامل",
      gender: "الجنس",
      birthDate: "تاريخ الميلاد",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      address: "العنوان",
      bloodType: "فصيلة الدم",
      height: "الطول",
      weight: "الوزن",
      ssn: "الرقم القومي",
      age: "العمر"
    },

    // Prescriptions
    prescriptionsTitle: "الوصفات الطبية",
    active: "نشطة",
    past: "سابقة",
    cardiologist: "أخصائي قلب",
    dermatologist: "أخصائي جلدية",
    uploadPdf: "رفع ملف PDF",
    download: "تنزيل",

    // Imaging
    imagingTitle: "التصوير والأشعة",
    search: "بحث",
    clinicalNotes: "الملاحظات السريرية",
    patient: "المريض",
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const t = translations[lang];
  const isRTL = lang === "ar";

  const toggleLanguage = () => setLang(prev => prev === "en" ? "ar" : "en");

  return (
    <LanguageContext.Provider value={{ lang, t, isRTL, toggleLanguage }}>
      <div dir={isRTL ? "rtl" : "ltr"} style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "inherit" }}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
