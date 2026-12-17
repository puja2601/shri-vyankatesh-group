import React from "react";
import {
  Building2,
  Handshake,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useOutletContext } from "react-router-dom";

const AboutUs = (props) => {
  const outlet = useOutletContext();
  const lang = props.lang !== undefined ? props.lang : outlet?.lang;
  const content = {
    mr: {
      badge: "आमची ओळख",
      title: "श्री व्यंकटेश उद्योग समूहाबद्दल",
      subtitle: "समूह एक  • उद्योग अनेक • विश्वासाची परंपरा",
      paragraphs: [
        "श्री व्यंकटेश उद्योग समूह हा आधुनिक अभियांत्रिकी, कृषी यंत्रसामग्री, पायाभूत सुविधा आणि बांधकाम क्षेत्रात भक्कमपणे उभा असलेला एक प्रगतिशील उद्योग समूह आहे. प्रामाणिकपणा, उच्च दर्जाची गुणवत्ता आणि ग्राहकांचा विश्वास या तीन मुख्य आधारस्तंभांवर आमच्या समूहाची उभारणी झाली आहे.",
        "ग्रामीण आणि औद्योगिक विकासाच्या गरजा लक्षात घेऊन, आम्ही तांत्रिकदृष्ट्या प्रगत आणि दीर्घकाळ टिकणारे उपाय देण्यावर भर देतो. प्रत्येक प्रकल्पात अचूक नियोजन, सुरक्षितता आणि पारदर्शक कार्यपद्धती जपणे ही आमची खासियत आहे.",
        "छत्रपती संभाजीनगर आणि बुलढाणा जिल्ह्यासह संपूर्ण महाराष्ट्रातील उद्योजक, शेतकरी आणि बांधकाम व्यावसायिकांच्या प्रगतीत विश्वासार्ह भागीदार म्हणून योगदान देणे, हीच आमची खरी ओळख आहे.",
      ],
      values: [
        {
          icon: <Handshake size={22} />,
          title: "पारदर्शक व्यवहार",
          desc: "प्रत्येक ग्राहक आणि भागीदारासोबत प्रामाणिक व दीर्घकालीन संबंध.",
        },
        {
          icon: <ShieldCheck size={22} />,
          title: "खात्रीशीर दर्जा",
          desc: "कोणतीही तडजोड न करता उच्च दर्जाचे तंत्रज्ञान आणि मटेरियल.",
        },
        {
          icon: <Building2 size={22} />,
          title: "भक्कम अनुभव",
          desc: "अभियांत्रिकी आणि बांधकाम क्षेत्रातील सखोल तांत्रिक जाण.",
        },
      ],
      cta: "आमच्याशी संपर्क साधा",
    },
    en: {
      badge: "WHO WE ARE",
      title: "About Shri Vyankatesh Industrial Group",
      subtitle: "One Group • Multiple Industries • Legacy of Trust",
      paragraphs: [
        "Shri Vyankatesh Industrial Group is a progressive enterprise rooted in modern engineering, agricultural development, and infrastructure growth. Built on the core pillars of integrity, uncompromised quality, and customer trust, our group stands for reliability in every commitment.",
        "Understanding the evolving needs of both rural and industrial sectors, we focus on delivering durable, technically sound, and practical solutions. Precision planning, workplace safety, and transparent execution define how we operate.",
        "With a strong foundation across Chhatrapati Sambhajinagar, Buldhana, and Maharashtra, we take pride in being a dependable growth partner for industries, farmers, and builders alike.",
      ],
      values: [
        {
          icon: <Handshake size={22} />,
          title: "Transparent Ethics",
          desc: "Honest dealings and long-term relationships with every client.",
        },
        {
          icon: <ShieldCheck size={22} />,
          title: "Assured Standards",
          desc: "Strict adherence to quality and technical precision.",
        },
        {
          icon: <Building2 size={22} />,
          title: "Strong Foundation",
          desc: "Deep domain expertise across industrial and civil execution.",
        },
      ],
      cta: "Connect With Us",
    },
  };

  const data = lang ? content.en : content.mr;

  return (
    <section id="about" className="relative z-10 py-10 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-[#00296b] font-extrabold px-3.5 py-1.5 rounded-full">
            <Sparkles size={20} className="text-amber-600" />
            <span className="text-xl">{data.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#00296b] leading-tight">
            {data.title}
          </h2>

          <p className="text-sm sm:text-base font-bold text-amber-600">
            {data.subtitle}
          </p>

          {/* समूहाची ओळख सांगणारे परिच्छेद */}
          <div className="space-y-3 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
            {data.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* ३ कार्यतत्त्वे (Core Values) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
            {data.values.map((val, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 hover:border-amber-400 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00296b] text-amber-400 flex items-center justify-center mb-2.5">
                  {val.icon}
                </div>
                <h4 className="text-sm font-extrabold text-[#00296b]">
                  {val.title}
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>

          {/* संपर्क बटण */}
          <div className="pt-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md transition"
            >
              <span>{data.cta}</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
