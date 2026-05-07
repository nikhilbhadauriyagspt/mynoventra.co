import React from "react";
import { Monitor, Wifi, Printer, Volume2, Usb, HardDrive } from "lucide-react";

const CategoryOverview = () => {
  const items = [
    {
      icon: <Monitor size={32} />,
      title: "Display & Graphics",
      text: "Learn how graphics drivers help your screen show clear visuals, correct resolution, and smooth movement.",
    },
    {
      icon: <Wifi size={32} />,
      title: "WiFi & Network",
      text: "Understand how network drivers help your computer connect with WiFi, routers, and internet devices.",
    },
    {
      icon: <Printer size={32} />,
      title: "Printer Connection",
      text: "Explore how printer drivers help your system recognize printers and send print commands properly.",
    },
    {
      icon: <Volume2 size={32} />,
      title: "Audio & Sound",
      text: "Know how audio drivers support speakers, headphones, microphones, and everyday sound output.",
    },
    {
      icon: <Usb size={32} />,
      title: "USB & Bluetooth",
      text: "Learn how connection drivers help wired and wireless devices communicate with your computer.",
    },
    {
      icon: <HardDrive size={32} />,
      title: "Storage Drivers",
      text: "Understand how storage drivers support SSDs, hard drives, and smooth access to system files.",
    },
  ];

  return (
    <section
      id="category"
      className="w-full bg-white font-['Poppins'] overflow-hidden py-20 px-6"
    >
      <div className="max-w-[1450px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#1565C0] text-[15px] font-bold mb-4">
            Driver Learning Topics
          </span>

          <h2 className="text-[34px] md:text-[40px]  leading-[1.15] text-[#07152f]">
            Explore Important{" "}
            <span className="text-[#1565C0]">Driver Categories</span>
          </h2>

          <p className="max-w-[650px] mx-auto mt-5 text-[#536477] text-[16px] leading-7">
            Simple learning sections to understand common software driver topics
            without confusing technical words.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white min-h-[165px] rounded-[18px] p-6 border border-[#e3eefb] shadow-[0_6px_18px_rgba(21,101,192,0.06)] flex gap-5"
            >
              <div className="w-[66px] h-[66px] rounded-[16px] bg-[#eaf4ff] text-[#1565C0] flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              <div>
                <h3 className="text-[#07152f] text-[20px] font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-[#5d6b7c] text-[15px] leading-7">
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