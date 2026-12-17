import React from "react";
import { useNavigate } from "react-router-dom";

const ReadMoreButton = ({ lang, divisionId }) => {
  const navigate = useNavigate();

  const routeMap = {
    engineering: "/engg-and-fab",
    construction: "/construction",
    earthmovers: "/earthmovers",
    "building-material": "/building-material",
    blocks: "/blocks",
    agrotech: "/agrotech",
  };

  const openPage = () => {
    const targetPath = routeMap[divisionId] || "/";
    navigate(targetPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-4 flex items-center gap-2">
      <button
        onClick={openPage}
        className="flex-1 bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
      >
        {lang ? "Read more" : "सविस्तर माहिती पहा!"}
      </button>
    </div>
  );
};

export default ReadMoreButton;
