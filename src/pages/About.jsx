import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  Monitor,
  Wifi,
  Printer,
  Volume2,
  Usb,
  ShieldCheck,
  Layers,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const cards = [
    {
      title: "Why We Started",
      text: "My Noventra was created to help everyday users understand computer drivers in simple, friendly language.",
      icon: BookOpen,
    },
    {
      title: "What We Explain",
      text: "We cover display, audio, WiFi, printer, USB, storage, and system driver topics for easy learning.",
      icon: Layers,
    },
    {
      title: "Our Promise",
      text: "Our website is educational only, with clear reading content and no software downloads or installation services.",
      icon: ShieldCheck,
    },
  ];

  const topics = [
    {
      title: "Screen & Visual Learning",
      text: "Understand how display and graphics drivers support resolution, visuals, and screen behavior.",
      icon: Monitor,
    },
    {
      title: "Sound & Speaker Basics",
      text: "Learn how audio drivers help speakers, headphones, and microphones work with your system.",
      icon: Volume2,
    },
    {
      title: "Internet Connection Topics",
      text: "Explore how network drivers help your computer connect with WiFi, routers, and online access.",
      icon: Wifi,
    },
    {
      title: "Printer Communication",
      text: "Know how printer drivers help your computer recognize printers and send print instructions.",
      icon: Printer,
    },
    {
      title: "Device Connection Basics",
      text: "Learn how USB drivers support keyboards, phones, storage devices, and other connected hardware.",
      icon: Usb,
    },
    {
      title: "Core System Understanding",
      text: "Read about chipset and system-level drivers that support communication inside your computer.",
      icon: Cpu,
    },
  ];

  return (
    <div className="bg-white font-['Poppins'] text-[#07152f] overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#f3f8ff] py-24 px-6 overflow-hidden">
        <div className="absolute top-[-160px] right-[-120px] w-[420px] h-[420px] bg-[#1565C0]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-140px] left-[-120px] w-[360px] h-[360px] bg-[#1565C0]/10 rounded-full blur-[80px]" />

        <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[#1565C0] text-[16px] font-semibold mb-6">
              About My Noventra
            </span>

            <h1 className="text-[50px]  leading-[1.15] mb-7 max-w-[760px]">
              Built to Make{" "}
              <span className="text-[#1565C0]">Driver Education</span> Easy
            </h1>

            <p className="text-[#526477] text-[17px] leading-8 max-w-[720px] mb-9">
              We started My Noventra because many users hear about software
              drivers but do not clearly understand what they do. Our goal is to
              make driver learning simple, safe, and easy for everyday readers.
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center gap-4 bg-[#1565C0] text-white h-[58px] px-8 rounded-full font-bold shadow-lg hover:bg-[#0f55a5] transition"
            >
              Learn More
              <span className="w-10 h-10 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </div>

          {/* NEW UNIQUE TOPIC PANEL */}
          <div className="relative bg-white rounded-[30px] border border-[#dcecff] p-7 shadow-[0_10px_28px_rgba(21,101,192,0.08)]">
            <div className="mb-6">
              <h2 className="text-[26px]  text-[#07152f]">
                What You Can Learn
              </h2>
              <p className="text-[#5d6b7c] text-[15px] leading-7 mt-2">
                Short, clear topics made for basic driver understanding.
              </p>
            </div>

            <div className="space-y-4">
              {topics.slice(0, 4).map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 rounded-[18px] bg-[#f7fbff] border border-[#e4f1ff] p-4"
                  >
                    <div className="w-[50px] h-[50px] rounded-full bg-[#e8f4ff] text-[#1565C0] flex items-center justify-center shrink-0">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-[17px]  text-[#07152f] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-[#5d6b7c] text-[14px] leading-6">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WHY STARTED */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative min-h-[560px] flex items-center justify-center">
            <div className="absolute w-[500px] h-[560px] bg-[#1565C0] rounded-[42%_58%_55%_45%/45%_35%_85%_55%]" />

            <img
              src="/about-man-laptop.avif"
              alt="Driver learning education"
              className="relative z-10 h-[560px] w-auto object-contain"
            />

            <div className="absolute z-20 left-[6%] top-[20%] bg-white text-[#1565C0] px-6 py-3 rounded-full text-[16px]  shadow-md">
              Simple Learning
            </div>

            <div className="absolute z-20 right-[6%] bottom-[18%] bg-[#e8f4ff] text-[#1565C0] px-6 py-3 rounded-full text-[16px]  shadow-md">
              Driver Basics
            </div>
          </div>

          <div>
            <span className="inline-block text-[#1565C0] text-[16px]  mb-5">
              Why We Started
            </span>

            <h2 className="text-[40px]  leading-[1.15] mb-7">
              Helping People Understand{" "}
              <span className="text-[#1565C0]">Drivers Without Confusion</span>
            </h2>

            <p className="text-[#526477] text-[17px] leading-8 mb-6">
              Many computer users depend on display, sound, WiFi, printer, USB,
              and storage drivers every day, but the topic often feels too
              technical. My Noventra was created to make this knowledge easier
              to understand.
            </p>

            <p className="text-[#526477] text-[17px] leading-8">
              We focus on education only. Our content explains what drivers are,
              why they matter, and how they help your computer work with
              connected hardware.
            </p>
          </div>
        </div>
      </section>

      {/* NEW DIFFERENT LEARNING TOPICS SECTION */}
      <section className="py-24 px-6 bg-[#f7fbff]">
        <div className="max-w-[1450px] mx-auto">
          <div className="max-w-[760px] mb-12">
            <span className="inline-block text-[#1565C0] text-[16px]  mb-4">
              Learning Areas
            </span>

            <h2 className="text-[40px]  leading-[1.15] text-[#07152f]">
              Driver Knowledge, Explained By Real Device Use
            </h2>

            <p className="text-[#526477] text-[17px] leading-8 mt-5">
              Instead of confusing names, we explain each topic by how people use
              their computer every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {topics.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-[22px] border border-[#dcecff] p-6 flex gap-5 shadow-[0_6px_18px_rgba(21,101,192,0.05)]"
                >
                  <div className="w-[58px] h-[58px] rounded-[16px] bg-[#1565C0] text-white flex items-center justify-center shrink-0">
                    <Icon size={27} />
                  </div>

                  <div>
                    <h3 className="text-[20px]  mb-3 text-[#07152f]">
                      {item.title}
                    </h3>
                    <p className="text-[#5d6b7c] text-[15px] leading-7">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PURPOSE CARDS */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1250px] mx-auto text-center mb-14">
          <span className="inline-block text-[#1565C0] text-[16px]  mb-5">
            Our Purpose
          </span>

          <h2 className="text-[40px]  leading-tight">
            Clear Driver Education,{" "}
            <span className="text-[#1565C0]">Made for Everyone</span>
          </h2>
        </div>

        <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#f7fbff] rounded-[26px] p-8 border border-[#dcecff] shadow-[0_6px_18px_rgba(21,101,192,0.05)]"
              >
                <div className="w-[72px] h-[72px] rounded-full bg-white text-[#1565C0] flex items-center justify-center mb-7 border border-[#dcecff]">
                  <Icon size={32} />
                </div>

                <h3 className="text-[22px]  mb-4">{item.title}</h3>

                <p className="text-[#5d6b7c] text-[15px] leading-7">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="bg-[#f3f8ff] border border-[#dcecff] rounded-[34px] px-8 md:px-14 py-14 text-center">
            <CheckCircle2 className="mx-auto text-[#1565C0] mb-5" size={46} />

            <h2 className="text-[#07152f] text-[40px]  mb-5">
              Learn How Drivers Help Your Computer Work
            </h2>

            <p className="text-[#526477] text-[16px] leading-8 max-w-[760px] mx-auto mb-8">
              Explore simple educational guides about computer drivers, hardware
              communication, and everyday device topics.
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center gap-4 bg-[#1565C0] text-white h-[58px] px-8 rounded-full font-bold shadow-lg hover:bg-[#0f55a5] transition"
            >
              Learn More
              <span className="w-10 h-10 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;