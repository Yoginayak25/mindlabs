// src/components/Footer.tsx
import { Link } from "react-router-dom";
import logo from "../assets/logodark.webp";
import looper from "../assets/looper.webp";

type FooterProps = {
  showLooperBg?: boolean;
};

export default function Footer({ showLooperBg = false }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="w-full relative">

      {/* ORANGE LOOPER BACKGROUND */}
      {showLooperBg && (
        <div className="absolute right-0 bottom-0 w-full h-full overflow-hidden pointer-events-none select-none z-30">
          <img
            src={looper}
            alt="footer background"
            className="absolute -right-60 -bottom-100 w-[600px] md:w-[750px] opacity-90"
          />
        </div>
      )}

      <div className="max-w-[1512px] mx-auto px-[120px] pt-20 pb-10 flex flex-col gap-20 bg-[#f4f4f4] relative z-10">

        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row justify-between gap-20">

          {/* LEFT SIDE */}
          <div className="w-[360px] h-[248px] flex flex-col gap-10">
            <img src={logo} alt="Mindlabs" className="w-[180px] h-[248px]" />

            <div className="space-y-2 text-[18px] leading-[22px] text-[#737373] font-dm font-normal">
              <p>sales@mindlabs.com</p>
              <p>+91 76708 34386</p>
              <p>support@mindlabs.com</p>
              <p>+91 84540 13033</p>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex items-center w-6 h-6 text-[#F7931A]">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.98 3.5A2.5 2.5 0 002.5 6a2.5 2.5 0 102.48-2.5zM3 8h4v13H3V8zm6 0h3.78v1.84h.05c.53-1 1.82-2.05 3.74-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-6.28c0-1.5-.03-3.42-2.12-3.42-2.12 0-2.45 1.66-2.45 3.31V21h-4V8z" />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE COLUMNS */}
          <div className="w-[508px] h-[230px] grid grid-cols-1 sm:grid-cols-3 gap-20">

            <div>
              <h4 className="text-[#004466] font-bold text-[20px] font-dm mb-4">Quick Links</h4>
              <ul className="space-y-2 text-[18px] font-dm text-[#737373]">
                <li><a href="#solutions" className="hover:text-[#0b4b5d]">Solutions</a></li>
                <li><a href="/#industries" className="hover:text-[#0b4b5d]">Industries</a></li>
                <li><a href="#products" className="hover:text-[#0b4b5d]">Product</a></li>
                <li><a href="#testimonial" className="hover:text-[#0b4b5d]">Testimonial</a></li>
                <li><a href="#contact" className="hover:text-[#0b4b5d]">Contact</a></li>
              </ul>
            </div>

            {/* PRODUCT LINKS — FIXED WITH <Link> */}
            <div>
              <h4 className="text-[#004466] font-bold text-[20px] font-dm mb-4">Product</h4>
              <ul className="space-y-2 text-[18px] font-dm text-[#737373]">
                <li><Link to="/anchor" className="hover:text-[#0b4b5d]">Anchor</Link></li>
                <li><Link to="/go" className="hover:text-[#0b4b5d]">Go</Link></li>
                <li><Link to="/lite-plus" className="hover:text-[#0b4b5d]">Lite+</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#004466] font-bold text-[20px] font-dm mb-4">Support</h4>
              <ul className="space-y-2 text-[18px] font-dm text-[#737373]">
                <li><a href="#solutions" className="hover:text-[#0b4b5d]">Getting started</a></li>
                <li><a href="#solutions" className="hover:text-[#0b4b5d]">Help center</a></li>
                <li><a href="#solutions" className="hover:text-[#0b4b5d]">Server status</a></li>
                <li><a href="#solutions" className="hover:text-[#0b4b5d]">Report a bug</a></li>
                <li><a href="#solutions" className="hover:text-[#0b4b5d]">Chat support</a></li>
              </ul>
            </div>

          </div>
        </div>

        <hr className="border-slate-200" />

        {/* FOOTER BOTTOM */}
        <div className="pt-6 text-center text-[18px] text-[#767494]">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 font-dm font-normal">
            <p>
              Copyright © {year}{" "}
              <span className="text-[#FF8200]">Mindlabs</span> | All Rights Reserved |
            </p>
            <div className="flex gap-4">
              <a href="#" className="underline text-[#004466] text-[18px] font-dm">Terms and Conditions</a>
              <a href="#" className="underline text-[#004466] text-[18px] font-dm">Privacy Policy</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
