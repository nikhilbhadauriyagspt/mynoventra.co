import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative w-full bg-[#f3f8ff] overflow-hidden font-['Poppins'] py-24 px-6">
      <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block text-[#1565C0] text-[16px] font-bold mb-4 relative">
            About My Noventra
            <span className="absolute left-0 -bottom-2 w-full h-[5px] bg-[#cfe5ff] rounded-full" />
          </span>

          <h2 className="text-[42px] md:text-[40px] leading-[1.12] text-[#07152f] mb-7">
            Learn Software Drivers{" "}
            <span className="text-[#1565C0]">In a Simple Way</span>
          </h2>

          <p className="text-[#4f5f73] text-[17px] leading-8 max-w-[650px] mb-9">
            My Noventra is an educational space where users can understand
            software driver topics without confusion. Learn how graphics, audio,
            WiFi, printer, USB, Bluetooth, and other drivers connect your system
            with hardware.
          </p>

          <div className="space-y-5 mb-10">
            {[
              "Clear learning content about common computer driver topics.",
              "Simple explanations for display, audio, network, printer, and USB drivers.",
              "Educational guides only, written for easy understanding.",
              "Helpful driver knowledge without complicated technical language.",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <CheckCircle2 size={22} className="text-[#1565C0] shrink-0" />
                <p className="text-[17px] text-[#26364a]">{item}</p>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-4 h-[58px] px-7 rounded-full bg-[#1565C0] text-white text-[17px] font-bold shadow-lg hover:bg-[#0d4fa0] transition"
          >
            Learn More
            <span className="w-10 h-10 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
              <ArrowUpRight size={22} />
            </span>
          </Link>
        </div>

        {/* RIGHT IMAGE STYLE */}
        <div className="relative min-h-[620px] flex items-end justify-center">
          <div className="absolute w-[520px] h-[510px] bg-[#1565C0] rounded-[42%_58%_55%_45%/45%_35%_10%_55%]" />

          <img
            src="/about-man-laptop.avif"
            alt="Man holding laptop for software driver learning"
            className="relative z-10 h-[600px] w-auto object-contain object-bottom"
          />

          <div className="absolute z-20 right-[6%] top-[25%] rotate-[7deg] bg-[#e8f4ff] text-[#1565C0] px-8 py-4 rounded-full text-[18px] font-bold shadow-md">
            Graphics
          </div>

          <div className="absolute z-20 left-[8%] bottom-[24%] rotate-[-7deg] bg-[#1565C0] text-white px-8 py-4 rounded-full text-[18px] font-bold shadow-md">
            Audio
          </div>

          <div className="absolute z-20 right-[10%] bottom-[12%] rotate-[-5deg] bg-[#dbeeff] text-[#1565C0] px-8 py-4 rounded-full text-[18px] font-bold shadow-md">
            WiFi
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;