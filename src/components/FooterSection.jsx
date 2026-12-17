import React from "react";
import { ArrowUp } from "lucide-react";

const FooterSection = ({ lang }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#00296b] text-white border-t-4 border-amber-400">
      {/* मुख्य ओळख भाग */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 text-center space-y-2.5">
        {/* लोगो आणि समूहाचे नाव */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <img
            src="/images/logo.webp"
            alt="Shri Venkatesh Group Logo"
            className="w-12 h-12 rounded-full bg-white p-0.5 object-contain border-2 border-amber-400"
          />
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
            {lang
              ? "SHRI VYANKATESH INDUSTRIAL GROUP"
              : "श्री व्यंकटेश उद्योग समूह"}
          </h3>
        </div>

        {/* Tagline / Motto */}
        <p className="text-sm sm:text-base font-bold text-amber-400 tracking-wide">
          Building Industry. Building Trust.
        </p>
        <p className="text-center  font-medium">
          © 2026{" "}
          <span className="text-white font-bold">
            Shri Vyankatesh Industrial Group
          </span>{" "}
          •Chh.Sambhajinagar, Maharashtra
        </p>
      </div>

      {/* तळाची कॉपीराइट पट्टी */}
      <div className="bg-[#001d4d] py-4 px-4 sm:px-6 border-t border-white/15">
        <div className="max-w-6xl mx-auto flex justify-center text-xs sm:text-sm text-slate-300">
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="bg-white/10 hover:bg-amber-500 hover:text-[#00296b] text-white font-bold text-xs px-4 py-2 rounded-full flex items-center gap-1.5 transition cursor-pointer"
          >
            <span>{lang ? "Back to Top" : "वर जा"}</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
