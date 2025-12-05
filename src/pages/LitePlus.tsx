import Navbar from "../components/Navbar";
import MindlabsLiteHero from "../components/litepluscomponent/Herosection";
import UseCasesSection from "../components/litepluscomponent/usecase";
import KeyFeaturesSection from "../components/litepluscomponent/Features";
import AlertSystemSection from "../components/litepluscomponent/Alertsystemsection";
import TechnicalSpecifications from "../components/litepluscomponent/Techinalspecification";
import DatasheetBanner from "../components/litepluscomponent/Datasheetlite";
import Footer from "../components/Footer";

// Background image (same as Go page)
import RightBg from "../assets/looper.webp";

export default function MindlabslitePage() {
  return (
    <>
      <Navbar/>
      <MindlabsLiteHero />
      <UseCasesSection />

      {/* ⭐ Background looper wrapper SAME AS MINDLABS GO PAGE */}
      <div className="relative overflow-hidden">
        <img
          src={RightBg}
          alt=""
          className="
            pointer-events-none select-none hidden md:block
            absolute -right-35 top-1/2
            -translate-y-1/2 translate-x-1/4
            w-[750px] opacity-90 z-10
          "
        />

        <KeyFeaturesSection />
        <AlertSystemSection />
      </div>

      <TechnicalSpecifications />
      <DatasheetBanner />

        {/* ⭐ FOOTER WITH ORANGE LOOPER BACKGROUND */}
             <Footer showLooperBg={true} />
     
    </>
  );
}
