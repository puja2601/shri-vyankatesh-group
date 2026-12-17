import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import App from "./App.jsx";
import HeroSection from "./components/HeroSection.jsx";
import AboutUs from "./components/AboutUs.jsx";
import DivisionsSection from "./components/DivisionsSection.jsx";
import OfficeSection from "./components/OfficeSection.jsx";

import EnggAndFabInfo from "./Pages/EnggAndFabInfo.jsx";
import ConstructionInfo from "./Pages/ConstructionInfo.jsx";
import EarthmoversInfo from "./Pages/EarthmoversInfo.jsx";
import BuildingMaterialInfo from "./Pages/BuildingMaterialInfo.jsx";
import BlocksInfo from "./Pages/BlocksInfo.jsx";
import AgroTechInfo from "./Pages/AgroTechInfo.jsx";

const routeDefinition = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<HeroSection />} />
    <Route path="home" element={<HeroSection />} />
    <Route path="about" element={<AboutUs />} />
    <Route path="divisions" element={<DivisionsSection />} />
    <Route path="contact" element={<OfficeSection />} />

    <Route path="engg-and-fab" element={<EnggAndFabInfo />} />
    <Route path="construction" element={<ConstructionInfo />} />
    <Route path="earthmovers" element={<EarthmoversInfo />} />
    <Route path="building-material" element={<BuildingMaterialInfo />} />
    <Route path="blocks" element={<BlocksInfo />} />
    <Route path="agrotech" element={<AgroTechInfo />} />

    <Route path="*" element={<HeroSection />} />
  </Route>,
);

const appRouter = createBrowserRouter(routeDefinition);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>,
);
