import React from "react";

const Headline = ({ lang }) => {
  return (
    <>
      <div
        id="headline"
        className="relative z-10 text-center  space-y-1 bg-[#00296b] w-[90%] mx-auto rounded-2xl p-5"
      >
        <h1 className="text-5xl text-white  font-extrabold">
          {lang
            ? "SHRI VYANKATESH INDUSTRIAL GROUP"
            : "श्री व्यंकटेश उद्योग समूह"}
        </h1>
        <p className="text-2xl text-amber-400 font-bold drop-shadow-[0_0_10px_rgba(245,158,11,0.9)]">
          Building Industry. Building Trust.
        </p>
        <p className="text-xl sm:text-base text-slate-200 max-w-2xl mx-auto pt-1 leading-relaxed">
          {lang
            ? "Delivering trusted solutions across 6 specialized verticals in industrial engineering, agricultural machinery, construction, and infrastructure."
            : "औद्योगिक अभियांत्रिकी, कृषी यंत्रसामग्री, बांधकाम आणि पायाभूत सुविधांच्या ६ विशेष विभागांमधून विश्वासार्ह सेवा."}
        </p>
      </div>
    </>
  );
};

export default Headline;
