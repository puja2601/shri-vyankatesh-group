import React from "react";
import { useOutletContext } from "react-router-dom";
import OurVision from "./OurVision";
import StrengthSection from "./StrengthSection";
import DivisionsSection from "./DivisionsSection";
import OfficeSection from "./OfficeSection";
import AboutUs from "./AboutUs";

const HeroSection = (props) => {
  const outlet = useOutletContext();
  const lang = props.lang !== undefined ? props.lang : outlet?.lang;

  return (
    <>
      <AboutUs lang={lang} />
      <StrengthSection lang={lang} />
      <OurVision lang={lang} />
      <DivisionsSection lang={lang} />
      <OfficeSection lang={lang} />
    </>
  );
};

export default HeroSection;
