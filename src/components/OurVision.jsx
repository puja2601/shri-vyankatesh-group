import React from "react";
import { Target, Eye, CheckCircle2 } from "lucide-react";

const OurVision = ({ lang }) => {
  const missionPoints = lang
    ? [
        "Delivering world-class quality in engineering, construction, and agricultural machinery.",
        "Ensuring timely project completion with complete transparency and safety.",
        "Building long-term trust with farmers, industries, and infrastructure partners.",
      ]
    : [
        "अभियांत्रिकी, बांधकाम आणि कृषी यंत्रसामग्री क्षेत्रात उच्च दर्जाची गुणवत्ता देणे.",
        "पूर्ण पारदर्शकता आणि सुरक्षिततेसह सर्व प्रकल्प वेळेत पूर्ण करणे.",
        "शेतकरी, उद्योजक आणि पायाभूत सुविधा भागीदारांसोबत दीर्घकालीन विश्वास निर्माण करणे.",
      ];

  return (
    <section id="mission" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-5">
        <span className="text-xl font-bold uppercase tracking-wider text-amber-600">
          {lang ? "OUR PURPOSE & DIRECTION" : "आमची वाटचाल आणि उद्दिष्ट"}
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#00296b] mt-1">
          {lang ? "Our Mission & Vision" : "आमचे ध्येय आणि दृष्टी"}
        </h2>
      </div>

      {/* Mission & Vision Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* १. आमचे ध्येय (Our Mission) */}
        <div className="bg-[#00296b] text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-blue-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shrink-0">
                <Target size={26} />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-amber-400">
                {lang ? "Our Mission" : "आमचे ध्येय (Mission)"}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-5">
              {lang
                ? "To empower agriculture, industry, and infrastructure development through reliable engineering solutions, superior building materials, and ethical business practices."
                : "विश्वासार्ह अभियांत्रिकी सेवा, उच्च दर्जाचे बांधकाम साहित्य आणि आधुनिक तंत्रज्ञानाच्या माध्यमातून कृषी, उद्योग व पायाभूत सुविधांच्या विकासाला गती देणे हे आमचे मुख्य ध्येय आहे."}
            </p>
          </div>

          {/* Bullet Points */}
          <div className="space-y-2.5 pt-4 border-t border-white/15">
            {missionPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100"
              >
                <CheckCircle2
                  size={16}
                  className="text-amber-400 shrink-0 mt-0.5"
                />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* २. आमची दृष्टी (Our Vision) */}
        <div className="bg-white text-slate-800 rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#00296b] flex items-center justify-center text-amber-400 shrink-0 shadow-xs">
                <Eye size={26} />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#00296b]">
                {lang ? "Our Vision" : "आमची दृष्टी (Vision)"}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang
                ? "To be recognized as Maharashtra's most trusted and diversified industrial group, setting benchmarks in quality, innovation, and customer satisfaction across all our six business verticals."
                : "आमच्या सर्व सहा व्यावसायिक विभागांमध्ये गुणवत्ता, नावीन्य आणि ग्राहक समाधानाचे नवे मापदंड निर्माण करून महाराष्ट्रातील सर्वात विश्वासार्ह आणि अग्रगण्य उद्योग समूह म्हणून ओळख निर्माण करणे."}
            </p>
          </div>

          {/* Bottom Highlight Box */}
          <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
            <p className="text-xs sm:text-sm font-bold text-[#00296b]">
              {lang
                ? "“Building Industry. Building Trust.” — Every project we deliver is a commitment to excellence."
                : "“उद्योग उभारणीतून विश्वासाची निर्मिती” — आमचा प्रत्येक प्रकल्प ही गुणवत्तेची वचनबद्धता आहे."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
