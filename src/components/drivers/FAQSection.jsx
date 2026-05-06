import React from "react";
import { ChevronDown } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What is a software driver?",
      text: "A software driver helps your computer communicate with hardware like display, sound, WiFi, printers, USB devices, and storage.",
    },
    {
      title: "Why does my computer need drivers?",
      text: "Drivers help connected hardware work properly. Without drivers, some devices may not respond correctly or may work with limited features.",
    },
    {
      title: "Which driver topics are commonly used?",
      text: "Common topics include graphics drivers, audio drivers, network drivers, printer drivers, Bluetooth drivers, USB drivers, and storage drivers.",
    },
    {
      title: "Can drivers affect computer performance?",
      text: "Yes. Drivers can affect screen quality, sound output, internet connection, printer response, device detection, and system stability.",
    },
    {
      title: "Is this website only for learning?",
      text: "Yes. Charming Tutor provides educational driver information in simple language for users who want to understand driver basics.",
    },
  ];

  return (
    <section className="w-full bg-white overflow-hidden font-['Poppins'] py-20 px-6">
      <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* LEFT FAQ CARDS */}
        <div className="space-y-5">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="relative ml-[38px] bg-[#eef6ff] rounded-[12px] overflow-visible"
              >
                <div className="absolute inset-0 rounded-[12px] opacity-[0.45] bg-[linear-gradient(to_right,#bcd8f4_1px,transparent_1px),linear-gradient(to_bottom,#bcd8f4_1px,transparent_1px)] bg-[size:24px_24px]" />

                <div className="absolute left-[-38px] top-[22px] w-[72px] h-[54px] rounded-[6px] bg-[#1565C0] text-white flex items-center justify-center text-[22px] font-bold shadow-lg z-20">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="relative z-10 w-full text-left pl-16 pr-6 py-6 flex items-center justify-between gap-5"
                >
                  <h3 className="text-[#111] text-[21px] md:text-[24px] font-bold leading-snug">
                    {item.title}
                  </h3>

                  <ChevronDown
                    size={24}
                    className={`text-[#1565C0] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="relative z-10 pl-16 pr-8 pb-7">
                    <p className="text-[#5f6470] text-[15px] leading-7 max-w-[620px]">
                      {item.text}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* RIGHT CONTENT */}
        <div className="max-w-[650px]">
          <span className="inline-flex items-center px-5 py-3 bg-[#1565C0] text-white text-[18px] font-medium rounded-[4px] shadow-md border border-white outline outline-1 outline-[#1565C0] mb-7">
            FAQ
          </span>

          <h2 className="text-[42px] md:text-[40px] font-extrabold leading-[1.12] text-[#111] mb-7">
            Common Questions About{" "}
            <span className="relative inline-block text-[#ff951c]">
              Drivers
              <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c]  rounded-full rotate-[-2deg]" />
            </span>
          </h2>

          <p className="text-[#5f4f58] text-[17px] leading-8 mb-8">
            This FAQ section explains software driver basics in simple language.
            It helps users understand how drivers support display, audio,
            printer, WiFi, USB, Bluetooth, and storage devices.
          </p>

          <p className="text-[#5f4f58] text-[17px] leading-8">
            The content is educational only and made for easy reading without
            confusing technical wording.
          </p>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;