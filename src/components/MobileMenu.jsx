import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const MobileMenu = ({ lang }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleScroll = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname === "/" || location.pathname === "/home") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  return (
    <>
      <div className="relative z-20 w-full flex flex-col items-center md:hidden py-2 px-2.5">
        <button
          onClick={() => setMenuOpen(true)}
          className="self-end bg-[#0b3b60] hover:bg-amber-500 hover:text-[#0b3b60] text-white text-2xl font-bold py-1 px-2.5 rounded-full shadow-md transition cursor-pointer"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          ></div>

          <div className="relative z-10 w-72 max-w-[80vw] h-full bg-[#00296b] text-white p-6 flex flex-col justify-between shadow-2xl border-l border-amber-400/30">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <span className="text-base font-extrabold text-amber-400">
                  {lang ? "SHRI VENKATESH" : "श्री व्यंकटेश समूह"}
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-amber-500 hover:text-[#00296b] text-white font-bold flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <nav className="mt-6 flex flex-col space-y-2 font-bold text-base text-left">
                <button
                  onClick={() => handleScroll("headline")}
                  className="px-4 py-3 rounded-xl hover:bg-amber-500 hover:text-[#00296b] transition text-left cursor-pointer"
                >
                  {lang ? "Home" : "मुख्यपृष्ठ"}
                </button>
                <button
                  onClick={() => handleScroll("about")}
                  className="px-4 py-3 rounded-xl hover:bg-amber-500 hover:text-[#00296b] transition text-left cursor-pointer"
                >
                  {lang ? "About us" : "आमच्याबद्दल"}
                </button>
                <button
                  onClick={() => handleScroll("divisions")}
                  className="px-4 py-3 rounded-xl hover:bg-amber-500 hover:text-[#00296b] transition text-left cursor-pointer"
                >
                  {lang ? "Our 6 Divisions" : "आमचे ६ उद्योग विभाग"}
                </button>
                <button
                  onClick={() => handleScroll("contact")}
                  className="px-4 py-3 rounded-xl hover:bg-amber-500 hover:text-[#00296b] transition text-left cursor-pointer"
                >
                  {lang ? "Offices & Contact" : "कार्यालये व संपर्क"}
                </button>
              </nav>
            </div>

            <div className="pt-4 border-t border-white/15">
              <a
                href="tel:+917038602999"
                className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#00296b] font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition"
              >
                <span>📞</span>
                <span>{lang ? "Call Now" : "थेट कॉल करा"}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileMenu;
