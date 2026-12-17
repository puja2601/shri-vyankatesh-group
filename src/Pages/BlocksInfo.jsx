import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  PhoneCall,
  Wrench,
  CheckCircle2,
  Images,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { blocksAndArticlesData } from "../data/blocksAndArticlesData";

const BlockShowcaseCard = ({ item, lang, onQuote, isReversed }) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const title = lang ? item.nameEn : `${item.nameMr} (${item.nameEn})`;
  const desc = lang ? item.descEn : item.descMr;
  const features = lang ? item.featuresEn : item.featuresMr;

  const prevImage = (e) => {
    if (e) e.stopPropagation();
    setActiveImgIdx((prev) => (prev === 0 ? item.images.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    if (e) e.stopPropagation();
    setActiveImgIdx((prev) => (prev === item.images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 40) nextImage();
    if (diff < -40) prevImage();
    setTouchStartX(null);
  };

  return (
    <>
      <div
        id={item.slug}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* मोठा मुख्य फोटो + बाजूचे बाण, काउंटर आणि झूम */}
          <div
            className={`lg:col-span-6 bg-slate-100 p-3 sm:p-5 flex items-center justify-center border-b lg:border-b-0 ${
              isReversed
                ? "lg:order-2 lg:border-l border-slate-200"
                : "lg:border-r border-slate-200"
            }`}
          >
            <div
              onClick={() => setIsZoomOpen(true)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              title={lang ? "Click to Zoom" : "मोठा फोटो पाहण्यासाठी क्लिक करा"}
              className="relative h-96 sm:h-122.5 w-full bg-white rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center shadow-xs cursor-zoom-in group/img select-none"
            >
              <img
                key={item.images[activeImgIdx]}
                src={item.images[activeImgIdx]}
                alt={`${item.nameEn} - ${activeImgIdx + 1}`}
                onError={(e) => {
                  e.currentTarget.classList.add("hidden");
                  e.currentTarget.nextElementSibling?.classList.remove(
                    "hidden",
                  );
                  e.currentTarget.nextElementSibling?.classList.add("flex");
                }}
                className="w-full h-full object-contain p-1 group-hover/img:scale-105 transition-transform duration-300"
              />

              {/* फोटो नसल्यास दिसणारा प्लेसहोल्डर */}
              <div className="hidden flex-col items-center justify-center text-slate-400 p-6 text-center w-full h-full">
                <Wrench size={42} className="text-[#00296b]/30 mb-2" />
                <p className="text-sm font-bold text-[#00296b]/70">
                  {item.nameEn}
                </p>
                <span className="text-xs text-slate-400 mt-1">
                  Photo {activeImgIdx + 1} ({item.images[activeImgIdx]})
                </span>
              </div>

              {/* डावा / उजवा स्क्रोल बाण */}
              {item.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#00296b]/85 hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center shadow-md transition cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#00296b]/85 hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center shadow-md transition cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* वर उजव्या कोपऱ्यात गॅलरी काउंटर */}
              <div className="absolute top-3 right-3 bg-[#00296b]/90 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                <Images size={14} className="text-amber-400" />
                <span>
                  {activeImgIdx + 1} / {item.images.length}
                </span>
              </div>

              {/* खाली उजव्या कोपऱ्यात झूम बटण */}
              <div className="absolute bottom-3 right-3 bg-amber-400 text-[#00296b] text-[11px] font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                <ZoomIn size={14} />
                <span>{lang ? "View Image" : "फोटो पहा"}</span>
              </div>
            </div>
          </div>

          {/* दुसरा भाग: संपूर्ण माहिती आणि कोटेशन बटणे */}
          <div
            className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between ${
              isReversed ? "lg:order-1" : ""
            }`}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00296b] leading-snug">
                {lang ? item.nameEn : item.nameMr}
              </h2>
              {!lang && (
                <p className="text-sm font-bold text-amber-600 mt-1">
                  {item.nameEn}
                </p>
              )}

              {/* माहिती */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                {desc}
              </p>

              {/* मुख्य वैशिष्ट्ये (Table Format) */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#00296b] mb-3">
                  {lang
                    ? "Key Features & Specifications:"
                    : "मुख्य वैशिष्ट्ये:"}
                </h3>

                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#00296b] text-white text-xs uppercase tracking-wider">
                        <th className="py-2.5 px-3.5 font-bold w-14">
                          {lang ? "Sr." : "क्र."}
                        </th>
                        <th className="py-2.5 px-3.5 font-bold">
                          {lang
                            ? "Specification / Feature"
                            : "वैशिष्ट्ये आणि तांत्रिक माहिती"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                      {features.map((feat, idx) => {
                        const hasColon = feat.includes(":");
                        const [label, ...rest] = hasColon
                          ? feat.split(":")
                          : [feat];
                        const value = rest.join(":");

                        return (
                          <tr
                            key={idx}
                            className="odd:bg-white even:bg-slate-50/80 hover:bg-amber-50/60 transition-colors"
                          >
                            <td className="py-2.5 px-3.5 font-bold text-[#00296b] align-top">
                              <div className="flex items-center gap-1.5">
                                <CheckCircle2
                                  size={15}
                                  className="text-amber-600 shrink-0"
                                />
                                <span>{String(idx + 1).padStart(2, "0")}</span>
                              </div>
                            </td>
                            <td className="py-2.5 px-3.5 text-slate-700">
                              {hasColon ? (
                                <>
                                  <span className="font-bold text-[#00296b]">
                                    {label.trim()}:
                                  </span>{" "}
                                  <span className="font-medium">
                                    {value.trim()}
                                  </span>
                                </>
                              ) : (
                                <span className="font-medium">{feat}</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onQuote(title)}
                className="flex-1 min-w-50 bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-bold text-xs sm:text-sm py-3.5 px-5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>
                  {lang ? "Request Quotation" : "या उत्पादनाचे कोटेशन मागवा"}
                </span>
                <FaWhatsapp size={18} />
              </button>

              <a
                href="tel:+917038602999"
                className="py-3.5 px-4 rounded-xl bg-amber-100 hover:bg-amber-400 text-[#00296b] font-bold text-xs sm:text-sm flex items-center gap-2 transition"
              >
                <PhoneCall size={18} />
                <span>{lang ? "Call" : "कॉल करा"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* पूर्ण स्क्रीन झूम लाइटबॉक्स (Full-Screen Zoom Modal) */}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between text-white mb-3 px-2"
          >
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-amber-400">
                {lang ? item.nameEn : item.nameMr}
              </h3>
              <p className="text-xs text-slate-300">
                {activeImgIdx + 1} / {item.images.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center transition cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-5xl h-[75vh] bg-white rounded-2xl overflow-hidden flex items-center justify-center p-4 shadow-2xl"
          >
            <img
              src={item.images[activeImgIdx]}
              alt={item.nameEn}
              className="max-w-full max-h-full object-contain"
            />

            {item.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center shadow-lg transition cursor-pointer"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center shadow-lg transition cursor-pointer"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

const BlocksAndArticlesInfo = () => {
  const outlet = useOutletContext();
  const lang = outlet?.lang || false;

  const handleBlockQuote = (productName) => {
    const phone = "917038602999";
    const msg = lang
      ? `Hello Shri Venkatesh Blocks & Cement Articles, I want a quotation and rates for: ${productName}`
      : `नमस्कार श्री व्यंकटेश ब्लॉक्स अँड सिमेंट आर्टिकल्स, मला '${productName}' चे दर आणि कोटेशन हवे आहे.`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };

  const scrollToBlock = (slug) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-8 px-4 sm:px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#00296b] text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-lg border-b-4 border-amber-400">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-block bg-amber-400 text-[#00296b] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                {lang
                  ? "• BLOCKS & CEMENT ARTICLES MANUFACTURING"
                  : "• ब्लॉक्स आणि सिमेंट आर्टिकल्स मॅन्युफॅक्चरिंग"}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                {lang
                  ? "Shri Venkatesh Blocks & Cement Articles"
                  : "श्री व्यंकटेश ब्लॉक्स अँड सिमेंट आर्टिकल्स"}
              </h1>
              <p className="text-slate-200 text-xs sm:text-base leading-relaxed">
                {lang
                  ? "High-quality cement concrete blocks, precast products, and durable cement utility items for construction."
                  : "उच्च दर्जाचे सिमेंट काँक्रीट ब्लॉक्स, प्रीकास्ट उत्पादने आणि बांधकामासाठी उपयुक्त सिमेंट वस्तू."}
              </p>
            </div>

            <a
              href="tel:+917038602999"
              className="self-start md:self-center inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#00296b] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md transition shrink-0"
            >
              <PhoneCall size={18} />
              <span>{lang ? "Call" : "कॉल करा"}</span>
            </a>
          </div>

          {/* ५ विभागांवर थेट जाण्यासाठी झटपट बटणे (Quick Jump Pills) */}
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-2">
            {blocksAndArticlesData.map((prod) => (
              <button
                key={prod.id}
                onClick={() => scrollToBlock(prod.slug)}
                className="text-xs font-bold bg-white/10 hover:bg-amber-400 text-white hover:text-[#00296b] px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                {prod.id}. {lang ? prod.nameEn : prod.nameMr}
              </button>
            ))}
          </div>
        </div>

        {/* सर्व ५ मुख्य विभागांचे सविस्तर कार्ड्स */}
        <div className="space-y-8">
          {blocksAndArticlesData.map((item, index) => (
            <BlockShowcaseCard
              key={item.id}
              item={item}
              lang={lang}
              onQuote={handleBlockQuote}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlocksAndArticlesInfo;
