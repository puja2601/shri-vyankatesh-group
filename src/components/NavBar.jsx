import React from "react";
import { Link } from "react-router-dom";
import LaptopMenu from "./LaptopMenu";

const NavBar = ({ lang, setLanguage, showLangBtn }) => {
  return (
    <>
      {!showLangBtn && (
        <div className="relative z-10 h-40 w-40 rounded-full mx-auto bg-white border-2 border-amber-400 shadow-lg bg-[url('/images/logo.webp')] bg-no-repeat bg-contain bg-center md:hidden"></div>
      )}

      {/* Laptop screen */}
      <div
        className={`relative z-20 hidden md:flex w-[90%] max-w-6xl mx-auto bg-amber-50 text-blue-950 rounded-2xl px-8 shadow-xl border border-white/15 justify-between items-center ${
          showLangBtn ? "h-16 my-1" : "h-15 mb-10"
        }`}
      >
        <Link
          to="/"
          className={`relative z-10 rounded-full bg-white border-2 border-amber-400 bg-[url('/images/logo.webp')] bg-no-repeat bg-contain bg-center shrink-0 transition-all ${
            showLangBtn ? "h-12 w-12" : "h-28 w-28"
          }`}
        />

        {/* Menu + Language Button */}
        <div className="flex items-center gap-6">
          <LaptopMenu lang={lang} />

          {showLangBtn && (
            <button
              onClick={setLanguage}
              className="bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-bold text-xs px-4 py-2 rounded-full transition cursor-pointer shadow-xs"
            >
              {lang ? "मराठी" : "English"}
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default NavBar;
