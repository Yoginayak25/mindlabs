import Navbar from "../components/Navbar";
import MindlabsAnchorHero from "../components/anchorcomponents/Herosection";
import UseCasesSection from "../components/anchorcomponents/Usecase";
import KeyFeaturesSection from "../components/anchorcomponents/Features";
import AdditionalAccessories from "../components/anchorcomponents/Additionalaccessories";
import TechnicalSpecifications from "../components/anchorcomponents/TechinalSpecification";
import AnchorDatasheetCTA from "../components/anchorcomponents/AnchorDatasheetCTA";
import Footer from "../components/Footer";
import RightBg from "../assets/looper.webp";


export default function MindlabsAnchorPage() {
  return (
    <>
     
      <Navbar/>
      <MindlabsAnchorHero />
      <UseCasesSection/>

       {/* WRAPPER WITH CONTROLLED BACKGROUND IMAGE */}
      
      <div className="relative overflow-hidden">
       <img src={RightBg} alt="" className=" pointer-events-none select-none hidden
        md:block absolute -right-35 top-1/2
        -translate-y-1/2 translate-x-1/4 w-[750px] 
        opacity-90 -z-10 " />
      
      <KeyFeaturesSection/>
      <AdditionalAccessories/>
      </div>
      <TechnicalSpecifications/>
    <AnchorDatasheetCTA/>
     <Footer />
    </>
  );
}
