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
import { enggProductsData } from "../data/enggProductsData";

const ProductShowcaseCard = ({ item, lang, onQuote, isReversed }) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const title = lang ? item.nameEn : `${item.nameMr} (${item.nameEn})`;
  const desc = lang ? item.descEn : item.descMr;
  const features = lang ? item.featuresEn : item.featuresMr;

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev === 0 ? item.images.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev === item.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div
        id={item.slug}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* (Multi-Image Gallery) */}
          <div
            className={`lg:col-span-6 bg-slate-100 p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 ${
              isReversed
                ? "lg:order-2 lg:border-l border-slate-200"
                : "lg:border-r border-slate-200"
            }`}
          >
            {/* १. मुख्य मोठा फोटो (क्लिक केल्यास झूम होईल आणि पूर्ण फोटो दिसेल) */}
            <div
              onClick={() => setIsZoomOpen(true)}
              title={lang ? "Click to Zoom" : "मोठा फोटो पाहण्यासाठी क्लिक करा"}
              className="relative h-72 sm:h-85 w-full bg-white rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center shadow-xs cursor-zoom-in group/img"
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
                className="w-full h-full object-contain p-3 group-hover/img:scale-105 transition-transform duration-300"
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

              {/* डावा / उजवा बाण (थेट फोटो बदलण्यासाठी) */}
              {item.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#00296b]/80 hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center shadow-md transition cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#00296b]/80 hover:bg-amber-500 text-white hover:text-[#00296b] flex items-center justify-center shadow-md transition cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* वर उजव्या कोपऱ्यात फोटो काउंटर */}
              <div className="absolute top-3 right-3 bg-[#00296b]/90 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                <Images size={14} className="text-amber-400" />
                <span>
                  {activeImgIdx + 1} / {item.images.length}
                </span>
              </div>

              {/* खाली उजव्या कोपऱ्यात झूम आयकॉन */}
              <div className="absolute bottom-3 right-3 bg-amber-400 text-[#00296b] text-[11px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                <ZoomIn size={14} />
                <span>{lang ? "view Image" : "फोटो पहा"}</span>
              </div>
            </div>

            {/* २. खाली स्क्रोल करता येणारी थंबनेल पट्टी (Horizontal Scrollable Strip) */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {lang
                    ? "Scroll & click to view all photos:"
                    : "सर्व फोटो पाहण्यासाठी स्क्रोल करून क्लिक करा:"}
                </p>
                <span className="text-[11px] font-bold text-[#00296b]">
                  {item.images.length} {lang ? "Photos" : "फोटो"} →
                </span>
              </div>

              <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 px-0.5 scroll-smooth">
                {item.images.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative shrink-0 w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden border-2 transition cursor-pointer bg-white flex items-center justify-center p-1 ${
                      activeImgIdx === idx
                        ? "border-amber-500 ring-2 ring-amber-400/50 scale-105 shadow-sm"
                        : "border-slate-200 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`Thumbnail ${idx + 1}`}
                      onError={(e) => {
                        e.currentTarget.classList.add("hidden");
                        e.currentTarget.nextElementSibling?.classList.remove(
                          "hidden",
                        );
                        e.currentTarget.nextElementSibling?.classList.add(
                          "flex",
                        );
                      }}
                      className="w-full h-full object-contain"
                    />
                    <span className="hidden text-[11px] font-bold text-slate-500">
                      Img {idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* दुसरा भाग: उत्पादनाची संपूर्ण माहिती आणि कोटेशन बटणे */}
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
                href="tel:+918530042091"
                className="py-3.5 px-4 rounded-xl bg-amber-100 hover:bg-amber-400 text-[#00296b] font-bold text-xs sm:text-sm flex items-center gap-2 transition"
              >
                <PhoneCall size={18} />
                <span>{lang ? "Call" : "कॉल करा"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ३. पूर्ण स्क्रीन झूम लाइटबॉक्स (Full-Screen Zoom Modal) */}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4"
        >
          {/* वर बंद करण्याचे बटण व नाव */}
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

          {/* मोठा झूम केलेला फोटो */}
          <div
            onClick={(e) => e.stopPropagation()}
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

const EnggAndFabInfo = () => {
  const outlet = useOutletContext();
  const lang = outlet?.lang || false;

  const handleProductQuote = (productName) => {
    const phone = "918530042091";
    const msg = lang
      ? `Hello Shri Venkatesh Engineering, I want a quotation and details for: ${productName}`
      : `नमस्कार श्री व्यंकटेश इंजिनिअरिंग, मला '${productName}' बद्दल कोटेशन आणि अधिक माहिती हवी आहे.`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };

  const scrollToProduct = (slug) => {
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
                {lang ? "• PRODUCT GALLERY" : "• उत्पादने आणि फोटो गॅलरी"}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                {lang
                  ? "Shri Venkatesh Engineering & Material Handling"
                  : "श्री व्यंकटेश इंजिनिअरिंग अँड मटेरियल हँडलिंग"}
              </h1>
              <p className="text-slate-200 text-xs sm:text-base leading-relaxed">
                {lang
                  ? "Browse specialized material handling solutions with multiple product views and request instant quotations."
                  : "आमच्या विशेष मटेरियल हँडलिंग उत्पादनांचे वेगवेगळे फोटो व माहिती खाली पहा आणि थेट कोटेशन मागवा."}
              </p>
            </div>

            <a
              href="tel:+918530042091"
              className="self-start md:self-center inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#00296b] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md transition shrink-0"
            >
              <PhoneCall size={18} />
              <span>{lang ? "Call" : "कॉल करा"}</span>
            </a>
          </div>

          {/* १० उत्पादनांवर थेट जाण्यासाठी झटपट बटणे (Quick Jump Pills) */}
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-2">
            {enggProductsData.map((prod) => (
              <button
                key={prod.id}
                onClick={() => scrollToProduct(prod.slug)}
                className="text-xs font-bold bg-white/10 hover:bg-amber-400 text-white hover:text-[#00296b] px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                {prod.id}. {lang ? prod.nameEn : prod.nameMr}
              </button>
            ))}
          </div>
        </div>

        {/* सर्व १० मुख्य पॉइंट्सचे सविस्तर मल्टी-इमेज विभाग */}
        <div className="space-y-8">
          {enggProductsData.map((item, index) => (
            <ProductShowcaseCard
              key={item.id}
              item={item}
              lang={lang}
              onQuote={handleProductQuote}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnggAndFabInfo;
