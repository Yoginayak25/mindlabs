import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
// import Footer from "./components/Footer"; // Assuming Footer is in components

// Pages
import Home from "./pages/Home";
import Anchor from "./pages/Anchor";
import Go from "./pages/Go";
import LitePlus from "./pages/LitePlus";
import Pharma from "./pages/Pharma";

// Layout wrapper to allow using useLocation inside App structure if needed, 
// or simply to keep the layout clean.
const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <Navbar isHome={isHome} />
      <main>{children}</main>
      
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anchor" element={<Anchor />} />
          <Route path="/go" element={<Go />} />
          <Route path="/lite-plus" element={<LitePlus />} />
          <Route path="/pharma" element={<Pharma />} />
          {/* Fallback placeholders for other routes */}
          <Route path="/food" element={<div className="pt-32 px-6 min-h-screen">Food & Beverage Page Placeholder</div>} />
          <Route path="/healthcare" element={<div className="pt-32 px-6 min-h-screen">Healthcare Page Placeholder</div>} />
          <Route path="/warehousing" element={<div className="pt-32 px-6 min-h-screen">Warehousing Page Placeholder</div>} />
          <Route path="/cleanrooms" element={<div className="pt-32 px-6 min-h-screen">Clean Rooms Page Placeholder</div>} />
          <Route path="/fmcg" element={<div className="pt-32 px-6 min-h-screen">FMCG Page Placeholder</div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;