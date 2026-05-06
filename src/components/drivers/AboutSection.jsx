import React from "react";
import { ExternalLink } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative w-full bg-[#eef6ff] overflow-hidden font-['Poppins'] py-24 px-6">
      <div className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#bcd8f4_1px,transparent_1px),linear-gradient(to_bottom,#bcd8f4_1px,transparent_1px)] bg-[size:28px_28px]" />

      <div className="relative z-10 max-w-[1600px]   mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT IMAGE */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-[22px]">
            <img
              src="/audio.avif"
              alt="Learning about computer drivers"
              width="720"
              height="760"
              className="w-full h-[720px] object-cover rounded-[22px]"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <span className="inline-flex items-center px-5 py-3 bg-[#1565C0] text-white text-[18px] font-medium rounded-[4px] shadow-md border border-white outline outline-1 outline-[#1565C0] mb-7">
            About Us
          </span>

          <h2 className="text-[42px] md:text-[40px] font-extrabold leading-[1.12] text-[#111] mb-7">
            Welcome to{" "}
            <span className="relative inline-block text-[#ff951c]">
              Charming Tutor
              <span className="absolute left-0 right-0 -bottom-0.5 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
            </span>{" "}
            Your Driver Learning Partner
          </h2>

          <p className="text-[#5f4f58] text-[17px] leading-8 max-w-[720px] mb-10">
            Charming Tutor explains software driver topics in a simple way.
            You can learn how display, audio, WiFi, printer, USB, Bluetooth,
            and other drivers help your computer communicate with hardware.
          </p>

          <div className="space-y-6">
            <div className="bg-white rounded-[8px] shadow-[0_14px_35px_rgba(0,0,0,0.08)] p-8 flex gap-5">
              <ExternalLink size={24} className="text-[#1565C0] shrink-0 mt-1" />

              <div>
                <h3 className="text-[22px] font-bold text-[#111] mb-4">
                  Simple Driver Explanations
                </h3>

                <p className="text-[#6b5f66] text-[16px] leading-7">
                  Read clear guides that explain driver basics without confusing
                  technical wording or complicated steps.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[8px] shadow-[0_14px_35px_rgba(0,0,0,0.08)] p-8 flex gap-5">
              <ExternalLink size={24} className="text-[#1565C0] shrink-0 mt-1" />

              <div>
                <h3 className="text-[22px] font-bold text-[#111] mb-4">
                  Main Computer Driver Topics
                </h3>

                <p className="text-[#6b5f66] text-[16px] leading-7">
                  Explore learning pages for graphics, sound, internet,
                  printers, USB devices, storage, and other common driver areas.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;