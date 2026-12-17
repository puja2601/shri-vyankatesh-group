import React, { useState, useMemo } from "react";
import {
  Wrench,
  Building2,
  Truck,
  PackageCheck,
  Blocks,
  Sprout,
  PhoneCall,
} from "lucide-react";
import { companiesData } from "../data/groupData";
import { FaWhatsapp } from "react-icons/fa";
import ReadMoreButton from "./ReadMoreButton";
import { useOutletContext } from "react-router-dom";

const DivisionsSection = (props) => {
  const outlet = useOutletContext();
  const lang = props?.lang !== undefined ? props.lang : outlet?.lang;
  const [selectedCategory, setSelectedCategory] = useState("all");

  const iconMap = {
    engineering: <Wrench size={28} />,
    construction: <Building2 size={28} />,
    earthmovers: <Truck size={28} />,
    "building-material": <PackageCheck size={28} />,
    blocks: <Blocks size={28} />,
    agrotech: <Sprout size={28} />,
  };

  const getText = (field) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    if (typeof field === "object") {
      return lang ? field.en || "" : field.mr || field.en || "";
    }
    return "";
  };

  const getList = (field) => {
    if (!field) return [];
    if (Array.isArray(field)) return field;
    if (typeof field === "object") {
      return lang ? field.en || [] : field.mr || field.en || [];
    }
    return [];
  };

  const divisions = useMemo(() => {
    const rawList = Array.isArray(companiesData)
      ? companiesData
      : Object.values(companiesData || {});

    return rawList.map((item, idx) => {
      const num = item.number || String(idx + 1).padStart(2, "0");
      return {
        ...item,
        uniqueKey: item.id || `div-${idx}`,
        tag: lang ? `Division ${num}` : `विभाग ${num}`,
        icon: iconMap[item.id] || <Wrench size={28} />,
        displayTitle: getText(item.name),
        displayCategory: getText(item.category),
        displayDesc: getText(item.description),
        displayServices: getList(item.services),
        primaryPhone: item.phones?.[0] || item.phones?.[1] || "7038602999",
        callPhone: item.phones?.[1] || item.phones?.[0] || "7038602999",
      };
    });
  }, [lang]);

  const filteredDivisions =
    selectedCategory === "all"
      ? divisions
      : divisions.filter((item) => item.uniqueKey === selectedCategory);

  const handleWhatsAppQuote = (divisionTitle, phone) => {
    const targetPhone = phone
      ? `91${phone.replace(/\D/g, "")}`
      : "917038602999";
    const message = lang
      ? `Hello Shri Venkatesh Industrial Group, I would like a quotation for: ${divisionTitle}`
      : `नमस्कार श्री व्यंकटेश उद्योग समूह, मला '${divisionTitle}' विभागाच्या सेवेबद्दल कोटेशन आणि माहिती हवी आहे.`;
    window.open(
      `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section id="divisions" className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
            {lang
              ? "OUR 6 SPECIALIZED VERTICALS"
              : "आमचे ६ विशेष व्यवसाय विभाग"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#00296b] mt-1">
            {lang
              ? "Six Pillars of Industrial Excellence"
              : "उद्योग आणि विकासाचे आमचे ६ भक्कम आधारस्तंभ"}
          </h2>
          <p className="text-xs sm:text-base text-slate-600 mt-2">
            {lang
              ? "Explore our 6 specialized divisions and request a direct quotation on WhatsApp."
              : "आमच्या ६ विशेष विभागांची संपूर्ण माहिती पहा आणि थेट WhatsApp वर कोटेशन मागवा."}
          </p>
        </div>

        {/* Category Filter Pills (groupData.js मधील 01 ते 06 क्रमाने) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#00296b] text-amber-400 shadow-md"
                : "bg-slate-100 text-slate-700 hover:bg-amber-100"
            }`}
          >
            {lang ? "All 6 Divisions" : "सर्व ६ विभाग"}
          </button>

          {divisions.map((div) => (
            <button
              key={div.uniqueKey}
              onClick={() => setSelectedCategory(div.uniqueKey)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                selectedCategory === div.uniqueKey
                  ? "bg-[#00296b] text-amber-400 shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-amber-100"
              }`}
            >
              {div.displayTitle
                ?.replace("Shri Venkatesh ", "")
                .replace("श्री व्यंकटेश ", "")}
            </button>
          ))}
        </div>

        {/* 6 Divisions Full Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDivisions.map((item) => (
            <div
              key={item.uniqueKey}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-amber-400 hover:bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div>
                {/* Top Icon & Division Number */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-[#00296b] text-amber-400 group-hover:bg-amber-500 group-hover:text-[#00296b] flex items-center justify-center transition-colors duration-300 shadow-xs">
                    {item.icon}
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-[#00296b]">
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-[#00296b] mb-2">
                  {item.displayTitle}
                </h3>

                {item.displayCategory && (
                  <p className="text-[12px] font-bold uppercase tracking-wide text-amber-700 mb-1">
                    {item.displayCategory}
                  </p>
                )}

                {/* Description */}
                {item.displayDesc && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {item.displayDesc}
                  </p>
                )}

                {/* All Services / Scope List */}
                {item.displayServices?.length > 0 && (
                  <div className="pt-3 mb-5 border-t border-slate-200/80">
                    <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#00296b] mb-2">
                      {lang
                        ? "Key Offerings & Scope:"
                        : "मुख्य सेवा आणि कार्यक्षेत्र:"}
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {item.displayServices.map((service, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold mt-0.5">
                            •
                          </span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-auto pt-4 border-t-3 border-slate-200 flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      handleWhatsAppQuote(item.displayTitle, item.primaryPhone)
                    }
                    className="flex-1 bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{lang ? "Get Quote" : "कोटेशन मागवा"}</span>
                    <FaWhatsapp size={18} />
                  </button>

                  <a
                    href={`tel:+91${item.callPhone}`}
                    aria-label="Call Division"
                    className="p-2.5 rounded-xl bg-amber-100 hover:bg-amber-400 text-[#00296b] transition"
                  >
                    <PhoneCall size={18} />
                  </a>
                </div>

                <ReadMoreButton lang={lang} divisionId={item.uniqueKey} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DivisionsSection;
