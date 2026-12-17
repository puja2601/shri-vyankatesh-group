import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import FooterSection from "./components/FooterSection";
import DetailButtons from "./components/DetailButtons";
import Headline from "./components/Headline";
import LangAndMenu from "./components/LangAndMenu";
import NavBar from "./components/NavBar";

const App = () => {
  const [lang, setLang] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/" || location.pathname === "/home";

  const setLanguage = () => {
    setLang((prev) => !prev);
  };

  // दुसऱ्या पेजवरून Home Page च्या ठराविक सेक्शनवर आल्यास तिथे स्मूथ स्क्रोल करेल
  useEffect(() => {
    if (isHomePage && location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [isHomePage, location]);

  return (
    <>
      {isHomePage ? (
        <>
          <div className="w-full h-full bg-blue-900 p-1.5 border-b-4 border-blue-700">
            <LangAndMenu setLanguage={setLanguage} lang={lang} />
          </div>

          <section
            id="headline"
            className="relative min-h-[80vh] w-full bg-no-repeat bg-cover bg-center bg-[url('/images/hero_mobile.jpg')]
            md:bg-[url('/images/hero_img.webp')] md:py-10 py-5 space-y-5"
          >
            <div className="absolute inset-0 bg-linear-to-t from-[#072842]/50 via-[#0b3b60]/15 to-transparent"></div>
            <header>
              <NavBar lang={lang} />
            </header>
            <Headline lang={lang} />
            <DetailButtons lang={lang} />
          </section>
        </>
      ) : (
        <header>
          <div className="w-full h-full bg-blue-900 p-1.5 border-b-4 border-blue-700 md:hidden">
            <LangAndMenu setLanguage={setLanguage} lang={lang} />
          </div>
          <div className="hidden md:block w-full bg-[#00296b] py-2">
            <NavBar lang={lang} setLanguage={setLanguage} showLangBtn={true} />
          </div>
        </header>
      )}

      <Outlet context={{ lang }} />

      <FooterSection lang={lang} />
    </>
  );
};

export default App;
