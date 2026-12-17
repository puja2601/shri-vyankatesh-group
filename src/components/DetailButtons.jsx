import React from "react";

const DetailButtons = ({ lang }) => {
  return (
    <>
      <div className=" relative z-10 pt-4 flex flex-wrap items-center justify-center gap-3 ">
        <a
          href="#divisions"
          className="bg-amber-500 text-[#00296b] font-extrabold text-xl px-4 py-3 rounded-xl shadow-md transition flex items-center gap-2"
        >
          <span>{lang ? "Our Divisions" : "आमचे उद्योग"}</span>
          <span>→</span>
        </a>

        {/* २. थेट कॉल करा बटण (मोबाईलवर थेट डायलर उघडेल) */}
        <a
          href="tel:+917038602999"
          className="bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xl px-4 py-3 rounded-xl backdrop-blur-xs transition flex items-center gap-2"
        >
          <span>📞</span>
          <span>{lang ? "Call Now" : "थेट कॉल करा"}</span>
        </a>
      </div>
    </>
  );
};

export default DetailButtons;
