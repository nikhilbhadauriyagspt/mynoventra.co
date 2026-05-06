import React from "react";
import { Monitor, Wifi, Printer, Volume2, Usb, HardDrive } from "lucide-react";

const CategoryOverview = () => {
  const items = [
    {
      icon: <Monitor size={38} />,
      title: "Display & Graphics",
      text: "Learn how display drivers help your screen show clear visuals, proper resolution, and smooth movement.",
    },
    {
      icon: <Wifi size={38} />,
      title: "WiFi & Network",
      text: "Understand how network drivers help your laptop connect with internet, routers, and wireless devices.",
    },
    {
      icon: <Printer size={38} />,
      title: "Printer Connection",
      text: "Explore how printer drivers help your computer recognize printers and send print commands properly.",
    },
    {
      icon: <Volume2 size={38} />,
      title: "Audio & Sound",
      text: "Know how sound drivers support speakers, headphones, microphones, and everyday audio output.",
    },
    {
      icon: <Usb size={38} />,
      title: "USB & Bluetooth",
      text: "Learn how connection drivers help external devices communicate with your computer correctly.",
    },
    {
      icon: <HardDrive size={38} />,
      title: "Storage Drivers",
      text: "Understand how storage drivers support SSDs, hard drives, and system data access.",
    },
  ];

  return (
    <section
      id="category"
      className="w-full bg-white font-['Poppins'] overflow-hidden py-24 px-6"
    >
      <div className="max-w-[1500px] mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center justify-center px-5 py-3 bg-[#1565C0] text-white text-[18px] font-medium rounded-[4px] shadow-md border border-white outline outline-1 outline-[#1565C0] mb-7">
            Driver Topics
          </span>

          <h2 className="text-[38px] md:text-[40px] font-extrabold leading-[1.12] text-[#111]">
            Explore Main{" "}
            <span className="relative inline-block text-[#ff951c]">
              Driver
              <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
            </span>
            <br />
            Categories
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {items.map((item, index) => (
            <div
              key={index}
              className="relative bg-white min-h-[160px] rounded-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.08)] border-l-[6px] border-[#1565C0] px-8 py-8 flex items-center gap-7 hover:-translate-y-1 transition duration-300"
            >
              <div className="w-[92px] h-[92px] rounded-[4px] bg-[#f4f4f4] text-[#1565C0] flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              <div>
                <h3 className="text-[#111] text-[22px] font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-[#6f6f6f] text-[16px] leading-7">
                  {item.text}
                </p>
              </div>

            
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategoryOverview;