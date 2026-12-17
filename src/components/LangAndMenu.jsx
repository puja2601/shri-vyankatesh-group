import React from "react";
import MobileMenu from "./MobileMenu";

const LangAndMenu = ({ lang, setLanguage }) => {
  return (
    <div className="flex items-center justify-between w-full px-3 sm:px-6 py-1">
      <p className="text-sm sm:text-xl md:pl-2 text-[#ffd60a] font-bold drop-shadow-[0_0_12px_rgba(245,158,11,0.85)]">
        {lang
          ? "One group • Multiple industries • One trust"
          : "समूह एक • उद्योग अनेक • विश्वासाची परंपरा"}
      </p>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          className="border-2 border-amber-400 bg-amber-50 hover:bg-amber-300 text-blue-950 rounded-3xl px-3.5 py-1.5 sm:px-5 sm:py-1.5 font-bold text-xs sm:text-sm transition cursor-pointer"
          onClick={setLanguage}
        >
          {lang ? "मराठी" : "English"}
        </button>
        <MobileMenu lang={lang} />
      </div>
    </div>
  );
};

export default LangAndMenu;
