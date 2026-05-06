import React from "react";
import { Link } from "react-router-dom";
import { Download, Monitor, Wifi, Printer, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden font-['Poppins']">
      <div className="relative min-h-[600px] lg:min-h-[650px] xl:min-h-[720px] 2xl:min-h-[800px] overflow-hidden bg-gradient-to-r from-[#1565C0] via-[#32348e] to-[#7c3b12]">
        <div className="absolute inset-0 opacity-[0.22] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Background Icons - Hidden on mobile, visible from md breakpoint upwards */}
        <Download className="absolute hidden md:block left-[7%] top-[22%] text-white/55 rotate-[-25deg]" size={70} />
        <Monitor className="absolute hidden md:block left-[44%] top-[5%] text-white/45 rotate-[-12deg]" size={90} />
        <Wifi className="absolute hidden md:block right-[33%] top-[18%] text-white/45 rotate-[12deg]" size={82} />
        <Printer className="absolute hidden md:block left-[49%] bottom-[12%] text-white/45 rotate-[-6deg]" size={76} />
        <ShieldCheck className="absolute hidden md:block left-[30%] bottom-[10%] text-white/40 rotate-[10deg]" size={80} />

        <div className="relative z-10 max-w-[1500px] mx-auto px-6 lg:px-12 min-h-[600px] lg:min-h-[650px] xl:min-h-[720px] 2xl:min-h-[800px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[600px] lg:min-h-[650px] xl:min-h-[720px] 2xl:min-h-[800px] gap-10">

            {/* Left Content */}
            <div className="max-w-[650px] text-white relative z-20">
              <span className="inline-flex items-center px-4 py-2 border border-white/30 bg-white/10 text-white rounded-[4px] text-[15px] mb-7">
                Charming Tutor
              </span>

              <h1 className="text-[40px] md:text-[54px] lg:text-[58px] xl:text-[64px] 2xl:text-[72px] font-extrabold leading-[1.05] mb-7">
                Learn About{" "}
                <span className="text-[#ff9d20] underline decoration-[#ff9d20] decoration-[4px] underline-offset-[10px]">
                  Software Drivers
                </span>{" "}
                Without Confusion
              </h1>

              <p className="text-[16px] md:text-[18px] leading-[1.8] text-white/90 max-w-[560px] mb-9">
                Explore simple guides about graphics, audio, WiFi, printer,
                USB, Bluetooth, and other computer driver topics in one place.
              </p>

              <div className="flex flex-wrap gap-5">
              

                <Link
                  to="/ask"
                  className="h-[60px] 2xl:h-[68px] px-8 2xl:px-10 rounded-[5px] bg-[#ff951c] text-white flex items-center justify-center text-[16px] 2xl:text-[17px] font-bold shadow-lg hover:bg-[#f1840d] transition"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Image Area */}
            <div className="relative hidden lg:flex h-[600px] lg:h-[650px] xl:h-[720px] 2xl:h-[800px] items-end justify-end overflow-visible">
              <img
                src="/hero.png"
                alt="Software driver learning"
                width="820"
                height="820"
                className="relative z-10 h-[580px] lg:h-[630px] xl:h-[700px] 2xl:h-[820px] w-auto max-w-none object-contain object-bottom translate-x-[50px] xl:translate-x-[120px] 2xl:translate-x-[380px] select-none"
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                draggable="false"
              />

              {/* Display Driver Badge */}
              <div className="absolute right-4 xl:right-10 2xl:right-[-180px] top-[150px] xl:top-[180px] 2xl:top-[210px] z-20 bg-white text-[#333] rounded-full px-5 xl:px-6 2xl:px-7 py-3 xl:py-3.5 2xl:py-4 shadow-xl flex items-center gap-3 whitespace-nowrap">
                <Monitor size={18} className="text-[#1565C0]" />
                <span className="text-[13px] xl:text-[14px] 2xl:text-[15px] font-medium">Display Driver Guides</span>
              </div>

              {/* WiFi Badge - Hidden on all laptop sizes, only shows on very large monitors (2xl+) */}
              <div className="absolute hidden 2xl:flex left-[20px] top-[390px] z-20 bg-white text-[#333] rounded-full px-7 py-4 shadow-xl items-center gap-3 whitespace-nowrap">
                <Wifi size={18} className="text-[#1565C0]" />
                <span className="text-[15px] font-medium">WiFi & Network Topics</span>
              </div>

              {/* Printer Driver Badge */}
              <div className="absolute right-4 xl:right-10 2xl:right-[-180px] bottom-[80px] xl:bottom-[110px] 2xl:bottom-[150px] z-20 bg-white text-[#333] rounded-full px-5 xl:px-6 2xl:px-7 py-3 xl:py-3.5 2xl:py-4 shadow-xl flex items-center gap-3 whitespace-nowrap">
                <Printer size={18} className="text-[#1565C0]" />
                <span className="text-[13px] xl:text-[14px] 2xl:text-[15px] font-medium">Printer Driver Basics</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
