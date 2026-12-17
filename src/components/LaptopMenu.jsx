import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LaptopMenu = ({ lang }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScroll = (sectionId) => {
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
    <div className="relative z-10 flex items-center gap-8 font-bold text-sm">
      <button
        onClick={() => handleScroll("headline")}
        className="hover:text-amber-400 transition cursor-pointer"
      >
        {lang ? "Home" : "मुख्यपृष्ठ"}
      </button>
      <button
        onClick={() => handleScroll("about")}
        className="hover:text-amber-400 transition cursor-pointer"
      >
        {lang ? "About us" : "आमच्याबद्दल"}
      </button>
      <button
        onClick={() => handleScroll("divisions")}
        className="hover:text-amber-400 transition cursor-pointer"
      >
        {lang ? "Our 6 Divisions" : "६ उद्योग विभाग"}
      </button>
      <button
        onClick={() => handleScroll("contact")}
        className="hover:text-amber-400 transition cursor-pointer"
      >
        {lang ? "Offices & Contact" : "कार्यालये व संपर्क"}
      </button>
    </div>
  );
};

export default LaptopMenu;
