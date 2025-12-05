import Navbar from "../components/Navbar";
import MindlabsGoHero from "../components/gocomponents/Herosection";
import UseCasesSection from "../components/gocomponents/usecase";
import KeyFeaturesSection from "../components/gocomponents/Features";
import AlertSystemSection from "../components/gocomponents/Alertsystemsection";
import TechnicalSpecifications from "../components/gocomponents/TechnicalSpecification";
import DatasheetBanner from "../components/gocomponents/Datasheetgo";

// Footer
import Footer from "../components/Footer";

// Background image
import RightBg from "../assets/looper.webp";

export default function MindlabsGoPage() {
  return (
    <>
    
<Navbar/>
      <MindlabsGoHero />
      <UseCasesSection />

      {/* WRAPPER WITH CONTROLLED BACKGROUND IMAGE */}
      <div className="relative overflow-hidden">
        <img
          src={RightBg}
          alt=""
          className="
            pointer-events-none select-none hidden
            md:block absolute -right-35 top-1/2
            -translate-y-1/2 translate-x-1/4 w-[750px] 
            opacity-90 z-10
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
