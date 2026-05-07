import React from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What is a software driver?",
      text: "A software driver helps your computer communicate with hardware such as the screen, sound, WiFi, printers, USB devices, and storage.",
    },
    {
      title: "Why does my computer need drivers?",
      text: "Drivers help hardware work correctly with your system. Without them, some devices may not respond properly or may work with limited features.",
    },
    {
      title: "Which driver topics are commonly used?",
      text: "Common driver topics include graphics, audio, network, printer, Bluetooth, USB, storage, chipset, monitor, and security drivers.",
    },
    {
      title: "Can drivers affect computer performance?",
      text: "Yes. Drivers can affect display quality, sound output, internet connection, printer response, device detection, and overall system stability.",
    },
    {
      title: "Is My Noventra only for learning?",
      text: "Yes. My Noventra shares educational driver information in simple language for users who want to understand driver basics.",
    },
  ];

  return (
    <section className="w-full bg-white overflow-hidden font-['Poppins'] py-24 px-6">
      <div className="max-w-[1450px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        {/* LEFT CONTENT */}
        <div className="max-w-[620px] lg:sticky lg:top-28">
          <span className="inline-block text-[#1565C0] text-[16px] font-bold mb-5 relative">
            FAQ
            <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#cfe5ff] rounded-full" />
          </span>

          <h2 className="text-[38px] md:text-[40px] leading-[1.12] text-[#07152f] mb-6">
            Common Questions About{" "}
            <span className="text-[#1565C0]">Software Drivers</span>
          </h2>

          <p className="text-[#526477] text-[17px] leading-8 mb-8">
            Find simple answers about driver basics, how drivers work, and why
            they matter for everyday computer hardware.
          </p>

          <div className="bg-[#f3f8ff] border border-[#dcecff] rounded-[22px] p-7 flex gap-5">
            <div className="w-[58px] h-[58px] rounded-full bg-[#1565C0] text-white flex items-center justify-center shrink-0">
              <HelpCircle size={28} />
            </div>

            <div>
              <h3 className="text-[#07152f] text-[21px] font-bold mb-2">
                Easy Driver Learning
              </h3>
              <p className="text-[#5d6b7c] text-[15px] leading-7">
                This section is made for education only, with clear explanations
                and no confusing technical wording.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FAQ */}
        <div className="space-y-5">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white border border-[#dcecff] rounded-[20px] shadow-[0_6px_18px_rgba(21,101,192,0.05)] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left px-6 md:px-7 py-6 flex items-center justify-between gap-5"
                >
                  <div className="flex items-center gap-5">
                    <span className="w-[44px] h-[44px] rounded-full bg-[#eaf4ff] text-[#1565C0] flex items-center justify-center text-[15px] font-bold shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-[#07152f] text-[19px] md:text-[21px] font-bold leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <ChevronDown
                    size={24}
                    className={`text-[#1565C0] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 md:px-7 pb-6 md:pl-[91px]">
                    <p className="text-[#5d6b7c] text-[15px] leading-7">
                      {item.text}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;