import React, { useState } from 'react';
import { Language } from '../types';

interface Props {
  lang: Language;
  onStart: () => void;
}

const EntryScreen: React.FC<Props> = ({ lang, onStart }) => {
  const isEn = lang === 'en';
 
  // State for user data
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartFlow = async () => {
    // 1. Validation - ensures we capture data before the session starts
    if (!name || !email) {
      alert(isEn ? "Please provide your name and email to continue." : "يرجى تقديم الاسم والبريد الإلكتروني للمتابعة.");
      return;
    }

    setIsSubmitting(true);

    // 2. Data Handshake with Google Sheets
    const SHEETS_URL = "https://script.google.com/macros/s/AKfycbzgGXGmQvfzQi9m6wUnmjcxu1EmZES7UgFfOiIb8exeF5wUYL0f7RydzYUcvwVlA_R_/exec";

    try {
      await fetch(SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors', // Essential for standard browser security with Apps Script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name,
          email: email,
          timestamp: new Date().toLocaleString()
        })
      });
    } catch (error) {
      // Optimistic Approach: Log the error but don't stop the user's progress
      console.error("Connectivity issue with the database, proceeding with assessment.");
    }

    // 3. Move to Assessment phase
    onStart();
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-serif font-bold text-[#2B2B2B] leading-tight">
          {isEn ? "Assess Your" : "قيم"} <br/>
          {isEn ? "Depression Level" : "مستوى الاكتئاب"}
        </h2>
        <p className="text-2xl text-[#AA1212]/80 font-serif italic">
          {isEn ? "Clinical Depression Assessment" : "تقييم الاكتئاب الإكلينيكي"}
        </p>
      </div>

      {/* REGISTRATION FORM SECTION */}
      <div className="bg-white border border-[#AA1212]/20 rounded-[2rem] p-8 shadow-md space-y-4">
        <h3 className="text-lg font-bold text-[#2B2B2B]">
          {isEn ? "Registration" : "التسجيل"}
        </h3>
        <input
          type="text"
          placeholder={isEn ? "Full Name" : "الاسم الكامل"}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-[#AA1212] outline-none transition-all"
        />
        <input
          type="email"
          placeholder={isEn ? "Email Address" : "البريد الإلكتروني"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-[#AA1212] outline-none transition-all"
        />
      </div>

      <div className="bg-[#fdfcfb] border border-[#AA1212]/10 rounded-[2rem] p-10 space-y-6 shadow-sm">
        <h3 className="text-xl font-bold text-[#2B2B2B] flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-[#AA1212] rounded-full" />
          {isEn ? "Assessment Overview:" : "نظرة عامة على التقييم:"}
        </h3>
        <ul className="space-y-4">
          {[
            isEn ? "Accurate scoring on the clinical depression scale" : "درجة دقيقة على مقياس الاكتئاب الإكلينيكي",
            isEn ? "Identification of physical and cognitive symptoms" : "تحديد الأعراض الجسدية والمعرفية",
            isEn ? "Detailed therapeutic roadmap and professional PDF" : "خارطة طريق علاجية مفصلة وملف PDF احترافي"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-4 group">
              <span className="text-[#AA1212] font-bold text-lg">•</span>
              <span className="text-[#2B2B2B]/80 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 text-center">
        <button
          onClick={handleStartFlow}
          disabled={isSubmitting}
          className="w-full md:w-auto px-16 py-6 bg-[#AA1212] text-white rounded-[1.5rem] font-bold text-xl shadow-2xl hover:bg-[#8e0f0f] transform hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
        >
          {isSubmitting ? (isEn ? "Processing..." : "جاري التحميل...") : (isEn ? "Start Assessment" : "ابدأ التقييم الآن")}
        </button>
      </div>
    </div>
  );
};

export default EntryScreen;