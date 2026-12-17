import React from "react";
import {
  ShieldCheck,
  Clock,
  Award,
  Wrench,
  Users,
  CheckCircle,
} from "lucide-react";

const StrengthSection = ({ lang }) => {
  const strengths = [
    {
      icon: <ShieldCheck size={28} />,
      title: lang
        ? "Uncompromised Quality"
        : "सर्वोत्तम आणि खात्रीशीर गुणवत्ता",
      desc: lang
        ? "ISI-certified materials, precision fabrication, and strict quality checks at every stage."
        : "प्रत्येक टप्प्यावर कडक गुणवत्ता तपासणी आणि दर्जेदार कच्च्या मालाचा वापर.",
    },
    {
      icon: <Clock size={28} />,
      title: lang ? "On-Time Delivery" : "वेळेवर प्रकल्प पूर्तता",
      desc: lang
        ? "Systematic planning and modern machinery to ensure zero project delays."
        : "आधुनिक यंत्रसामग्री आणि अचूक नियोजनामुळे सर्व कामे ठरलेल्या वेळेत पूर्ण.",
    },
    {
      icon: <Wrench size={28} />,
      title: lang ? "6 Specialized Verticals" : "एकाच छताखाली ६ विशेष सेवा",
      desc: lang
        ? "Complete end-to-end solutions from earthmoving and building materials to heavy engineering."
        : "अर्थमूव्हर्स आणि बिल्डिंग मटेरियलपासून ते हेवी इंजिनिअरिंगपर्यंत सर्व सुविधा एकाच ठिकाणी.",
    },
    {
      icon: <Users size={28} />,
      title: lang ? "Experienced Technical Team" : "अनुभवी आणि कुशल तंत्रज्ञ",
      desc: lang
        ? "Skilled engineers, certified welders, and dedicated ground staff for complex industrial jobs."
        : "जटिल औद्योगिक आणि बांधकाम प्रकल्पांसाठी अनुभवी इंजिनिअर्स आणि कुशल कामगार वर्ग.",
    },
  ];

  const stats = [
    {
      number: "6+",
      label: lang ? "Business Verticals" : "विशेष उद्योग विभाग",
    },
    {
      number: "100%",
      label: lang ? "Quality Assurance" : "गुणवत्तेची हमी",
    },
    {
      number: "24/7",
      label: lang ? "Project & Site Support" : "साईट आणि सेवा सपोर्ट",
    },
    {
      number: "500+",
      label: lang ? "Satisfied Clients" : "समाधानी ग्राहक",
    },
  ];

  return (
    <section
      id="strengths"
      className="bg-slate-50 py-14 px-4 sm:px-6 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xl font-extrabold uppercase tracking-wider text-amber-600">
            {lang ? "WHY CHOOSE US" : "आम्हालाच का निवडावे?"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#00296b] mt-1">
            {lang ? "Our Core Strengths" : "आमची ताकद आणि वैशिष्ट्ये"}
          </h2>
          <p className="text-xs sm:text-base text-slate-600 mt-2">
            {lang
              ? "Built on years of engineering expertise, modern fleet, and unwavering commitment to customer trust."
              : "वर्षानुवर्षांचा अभियांत्रिकी अनुभव, आधुनिक यंत्रसामग्री आणि ग्राहकांच्या विश्वासावर उभी असलेली आमची कार्यप्रणाली."}
          </p>
        </div>

        {/* 1. Key Numbers / Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#00296b] text-white rounded-2xl p-5 text-center shadow-md border border-blue-900"
            >
              <div className="text-2xl sm:text-4xl font-extrabold text-amber-400">
                {item.number}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* 2. Strengths Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200 hover:border-amber-400 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#00296b] text-amber-400 group-hover:bg-amber-500 group-hover:text-[#00296b] flex items-center justify-center mb-4 transition-colors duration-300 shadow-xs">
                {item.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#00296b] mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3. Bottom Trust Banner */}
        <div className="mt-10 bg-white border border-amber-300 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award size={32} className="text-amber-500 shrink-0" />
            <div>
              <h4 className="text-sm sm:text-lg font-extrabold text-[#00296b]">
                {lang
                  ? "Udyam Registered & Government Compliant Enterprise"
                  : "उद्यम नोंदणीकृत आणि विश्वासार्ह व्यावसायिक समूह"}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                {lang
                  ? "Transparent billing, safety-first execution, and customized industrial quotes."
                  : "पारदर्शक व्यवहार, सुरक्षित कार्यपद्धती आणि तुमच्या गरजेनुसार अचूक कोटेशन."}
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition shrink-0 flex items-center gap-2"
          >
            <CheckCircle size={16} />
            <span>{lang ? "Get a Quote" : "कोटेशन मागवा"}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default StrengthSection;
