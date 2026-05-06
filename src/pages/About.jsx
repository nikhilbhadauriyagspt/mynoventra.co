import {
  ArrowRight,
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
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const learningAreas = [
    { title: "Display", icon: Monitor },
    { title: "Audio", icon: Volume2 },
    { title: "Network", icon: Wifi },
    { title: "Printer", icon: Printer },
    { title: "USB", icon: Usb },
    { title: "System", icon: Cpu },
  ];

  const cards = [
    {
      title: "Understand the Role of Drivers",
      text: "Learn how drivers act as a bridge between your computer system and connected hardware.",
      icon: BookOpen,
    },
    {
      title: "Read Device Topic Guides",
      text: "Explore simple explanations for display, audio, WiFi, printer, USB, and other driver areas.",
      icon: Layers,
    },
    {
      title: "Learn in a Safe Format",
      text: "Our website is made for educational reading only, with no software downloads or repair services.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="bg-white  font-['Poppins'] text-[#111] overflow-hidden">

      {/* HERO */}
      <section className="relative bg-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-[size:28px_28px]" />

        <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex px-5 py-3 bg-[#1565C0] text-white rounded-[4px] text-[16px] font-medium mb-7">
              About Charming Tutor
            </span>

            <h1 className="text-[44px] md:text-[64px] font-extrabold leading-[1.08] mb-7">
              Learn Computer{" "}
              <span className="relative inline-block text-[#ff951c]">
                Drivers
                <span className="absolute left-0 right-0 -bottom-0.5 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
              </span>{" "}
              in a Clear Way
            </h1>

            <p className="text-[#5f6470] text-[17px] leading-8 max-w-[720px] mb-9">
              Charming Tutor is an educational website that explains how
              software drivers help your computer work with display, sound,
              internet, printers, USB devices, and other connected hardware.
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center gap-3 bg-[#ff951c] text-white px-9 py-4 rounded-[6px] font-semibold hover:bg-[#f1840d] transition"
            >
              Explore Learning Topics <ArrowRight size={18} />
            </Link>
          </div>

          <div className="bg-white rounded-[24px] border border-[#e5e7eb] shadow-[0_20px_55px_rgba(0,0,0,0.08)] p-8">
            <div className="grid grid-cols-2 gap-5">
              {learningAreas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="bg-[#f4f9ff] rounded-[18px] p-7 text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-[14px] bg-white text-[#1565C0] flex items-center justify-center mb-4 shadow-sm">
                      <Icon size={26} />
                    </div>

                    <p className="text-[#111] text-[16px] font-bold">
                      {item.title} Drivers
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-[42%_58%] gap-16 items-center">
          <div className="rounded-[24px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
            <img
              src="/network.avif"
              alt="Driver education"
              className="w-full h-[560px] object-cover"
            />
          </div>

          <div>
            <span className="inline-flex px-5 py-3 bg-[#1565C0] text-white rounded-[4px] text-[16px] font-medium mb-7">
              What We Explain
            </span>

            <h2 className="text-[40px] md:text-[56px] font-extrabold leading-[1.12] mb-7">
              Simple Reading for{" "}
              <span className="relative inline-block text-[#ff951c]">
                Driver Basics
                <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
              </span>
            </h2>

            <p className="text-[#5f6470] text-[17px] leading-8 mb-5">
              Driver information can look technical, but the basic idea is easy:
              drivers help your computer and hardware understand each other.
            </p>

            <p className="text-[#5f6470] text-[17px] leading-8">
              Our pages explain driver topics in a clean educational format, so
              readers can learn what each driver type does and why it matters in
              daily computer use.
            </p>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="py-24 px-6 bg-[#f8fbff]">
        <div className="max-w-[1250px] mx-auto text-center mb-14">
          <span className="inline-flex px-5 py-3 bg-[#1565C0] text-white rounded-[4px] text-[16px] font-medium mb-7">
            Learning Style
          </span>

          <h2 className="text-[40px] md:text-[56px] font-extrabold leading-tight">
            Educational Content,{" "}
            <span className="relative inline-block text-[#ff951c]">
              Simple Words
              <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
            </span>
          </h2>
        </div>

        <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-[22px] p-9 shadow-[0_18px_45px_rgba(0,0,0,0.07)] border border-[#e5e7eb]"
              >
                <div className="w-[76px] h-[76px] rounded-[18px] bg-[#1565C0] text-white flex items-center justify-center mb-7">
                  <Icon size={34} />
                </div>

                <h3 className="text-[23px] font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-[#5f6470] text-[15px] leading-7">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="bg-white border border-[#e5e7eb] rounded-[22px] shadow-[0_18px_45px_rgba(0,0,0,0.08)] px-6 md:px-12 py-12 text-center">
            <CheckCircle2 className="mx-auto text-[#1565C0] mb-5" size={42} />

            <h2 className="text-[#111] text-[34px] md:text-[46px] font-extrabold mb-5">
              Made for Driver Learning
            </h2>

            <p className="text-[#5f6470] text-[16px] leading-8 max-w-[760px] mx-auto mb-8">
              Read clear educational guides about driver basics, device
              communication, and common computer hardware topics.
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center gap-3 bg-[#ff951c] text-white px-10 py-4 rounded-[6px] font-semibold hover:bg-[#f1840d] transition"
            >
              Learn More <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;