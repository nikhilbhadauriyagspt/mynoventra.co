import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Troubleshooting from '../components/drivers/Troubleshooting';
import FAQSection from '../components/drivers/FAQSection';
import { blogPosts } from '../blogData';
import {
  ArrowUpRight,
  Cpu,
  Monitor,
  HardDrive,
  Printer,
  ShieldCheck,
  Wifi,
  Volume2,
  Keyboard,
  ScanLine,
  Webcam,
  Usb,
  Zap,
  Settings,
  Bluetooth,
  MemoryStick,
  Calendar,
  Clock,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AboutSection from '../components/drivers/AboutSection';

const AllAboutDrivers = () => {
  const [activeType, setActiveType] = useState('essential');
  const latestBlogs = blogPosts.slice(0, 3);

  const essentialItems = [
    {
      title: 'Chipset Driver',
      content: 'Helps the main parts of your computer communicate with each other, including the processor, memory, ports, and motherboard.',
      color: 'blue',
    },
    {
      title: 'Graphics Driver',
      content: 'Helps your screen display clear visuals, correct resolution, smooth video, and better graphics performance.',
      color: 'blue',
    },
    {
      title: 'Audio Driver',
      content: 'Helps your speakers, headphones, microphone, and sound settings work properly with your system.',
      color: 'blue',
    },
    {
      title: 'Network Driver',
      content: 'Helps your computer connect to WiFi, Ethernet, and other network features for stable internet access.',
      color: 'blue',
    },
  ];

  const hardwareItems = [
    {
      title: 'Storage Controller',
      content: 'Helps your system recognize and communicate with SSD or HDD storage so files and startup processes work smoothly.',
      color: 'orange',
    },
    {
      title: 'USB Driver',
      content: 'Helps USB devices connect, respond, transfer data, and work correctly when plugged into your computer.',
      color: 'orange',
    },
    {
      title: 'Bluetooth Driver',
      content: 'Helps wireless devices like headphones, keyboards, speakers, and accessories pair and stay connected.',
      color: 'orange',
    },
    {
      title: 'Keyboard / Touchpad Driver',
      content: 'Helps laptop keyboards, touchpads, gestures, clicks, and input controls respond the way they should.',
      color: 'orange',
    },
  ];

  const peripheralItems = [
    {
      title: 'Printer Driver',
      content: 'Helps your computer send the right print instructions so documents, images, and layouts print correctly.',
      color: 'emerald',
    },
    {
      title: 'Scanner Driver',
      content: 'Helps scanners connect with your system and capture documents or images in the right format.',
      color: 'emerald',
    },
    {
      title: 'Webcam Driver',
      content: 'Helps your camera work with video calls, apps, and recording tools with better stability.',
      color: 'emerald',
    },
    {
      title: 'Monitor Driver',
      content: 'Helps your display use the right resolution, refresh rate, and screen settings for clearer viewing.',
      color: 'emerald',
    },
  ];

  const advancedItems = [
    {
      title: 'BIOS / UEFI',
      content: 'Helps your computer start correctly and prepares the core hardware before the operating system loads.',
      color: 'purple',
    },
    {
      title: 'Security Driver',
      content: 'Helps support secure features such as trusted hardware communication, encryption, and safe system access.',
      color: 'purple',
    },
    {
      title: 'Power Management Driver',
      content: 'Helps control battery use, sleep mode, heat balance, and power behavior for smoother daily use.',
      color: 'purple',
    },
    {
      title: 'Advanced Display Support',
      content: 'Helps improve display stability, screen output, color behavior, and graphics coordination.',
      color: 'purple',
    },
  ];

  const driverTypes = useMemo(
    () => [
      {
        id: 'essential',
        label: 'Essential',
        icon: Cpu,
        items: essentialItems,
        color: 'blue',
      },
      {
        id: 'hardware',
        label: 'Hardware',
        icon: HardDrive,
        items: hardwareItems,
        color: 'orange',
      },
      {
        id: 'peripheral',
        label: 'Peripherals',
        icon: Printer,
        items: peripheralItems,
        color: 'emerald',
      },
      {
        id: 'advanced',
        label: 'Advanced',
        icon: ShieldCheck,
        items: advancedItems,
        color: 'purple',
      },
    ],
    []
  );

  const activeGroup = driverTypes.find((item) => item.id === activeType);

  const imageMap = {
    'Chipset Driver': '/chipset.avif',
    'Graphics Driver': '/graphics.avif',
    'Audio Driver': '/audio.avif',
    'Network Driver': '/network.avif',
    'Storage Controller': '/storage.avif',
    'USB Driver': '/usb.avif',
    'Bluetooth Driver': '/bluetooth.avif',
    'Keyboard / Touchpad Driver': '/keyboard.avif',
    'Printer Driver': '/printer.avif',
    'Scanner Driver': '/scanner.avif',
    'Webcam Driver': '/webcam.avif',
    'Monitor Driver': '/monitor.avif',
    'BIOS / UEFI': '/bios.avif',
    'Security Driver': '/security.avif',
    'Power Management Driver': '/power.avif',
    'Advanced Display Support': '/display.avif',
  };

  const getLinkPath = (title) => {
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes('bios')) return '/drivers/bios';
    if (lowerTitle.includes('power management')) return '/drivers/power-management';
    if (lowerTitle.includes('keyboard') || lowerTitle.includes('touchpad')) return '/drivers/input';
    if (lowerTitle.includes('storage')) return '/drivers/storage';

    return `/drivers/${lowerTitle.split(' ')[0]}`;
  };

  return (
    <div className="bg-white font-['Poppins']">
      <CategoryOverview onAction={() => { }} />
      <AboutSection />

      {/* Why Drivers Matter */}
      <section className="w-full bg-[#f3f8ff] overflow-hidden font-['Poppins'] py-24 px-6">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="relative min-h-[620px] flex items-end justify-center">
            <div className="absolute w-[520px] h-[520px] bg-[#1565C0] rounded-[42%_58%_55%_45%/45%_50%_65%_55%]" />

            <img
              src="/why-driver-man.avif"
              alt="Learning why software drivers matter"
              className="relative z-10 h-[870px] w-auto object-contain object-bottom"
            />


          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-[680px]">
            <span className="inline-block text-[#1565C0] text-[16px] font-bold mb-5 relative">
              Why Drivers Matter
              <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#cfe5ff] rounded-full" />
            </span>

            <h2 className="text-[42px] md:text-[40px]  leading-[1.12] text-[#07152f] mb-7">
              Drivers Help Your Computer{" "}
              <span className="text-[#1565C0]">Work With Hardware</span>
            </h2>

            <p className="text-[#4f5f73] text-[17px] leading-8 mb-9">
              Software drivers act like a bridge between your computer and its
              hardware. They help the system understand devices such as the screen,
              speakers, printer, WiFi adapter, USB ports, storage drives, and more.
            </p>

            <div className="space-y-5">
              {[
                {
                  title: "Better System Communication",
                  text: "Drivers help your operating system send the right instructions to connected hardware.",
                },
                {
                  title: "Clear Device Understanding",
                  text: "They allow your computer to recognize different parts and use them in the correct way.",
                },
                {
                  title: "Smooth Everyday Use",
                  text: "Display, sound, internet, printing, and USB functions often depend on proper driver behavior.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[18px] border border-[#dcecff] p-6 shadow-[0_8px_24px_rgba(21,101,192,0.06)]"
                >
                  <h3 className="text-[#07152f] text-[20px] font-bold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#5d6b7c] text-[15px] leading-7">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Driver Categories */}
      <section
        id="category"
        className="relative py-20 bg-white overflow-hidden font-['Poppins']"
      >
        <div className="relative z-10 max-w-[1500px] mx-auto px-6">
          {/* Heading */}
          <div className="mb-12">
            <h2 className="text-[34px] md:text-[40px]  text-[#222] leading-tight">
              Our Popular Drivers
            </h2>
            <div className="mt-2 ml-[95px] w-[90px] h-[4px] bg-[#1565C0] rounded-full rotate-[-4deg]" />
          </div>

          {/* All Driver Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
            {driverTypes
              .flatMap((group) => group.items)
              .map((item, index) => (
                <Link
                  key={index}
                  to={getLinkPath(item.title)}
                  className="bg-[#f3f6fb] rounded-[6px] min-h-[82px] px-7 py-5 flex items-center gap-5 border border-[#edf1f7]"
                >
                  <div className="w-[58px] h-[58px] rounded-full bg-white border border-[#dce9f8] flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={imageMap[item.title]}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>

                  <h3 className="text-[#101828] text-[17px] font-medium leading-snug">
                    {item.title}
                  </h3>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FAQSection />

      {/* CTA Section */}
      <section className="w-full bg-white py-20 px-6 font-['Poppins'] overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
          <div className="relative bg-[#f3f8ff] border border-[#dcecff] rounded-[34px] px-8 md:px-16 py-16 text-center overflow-hidden">

            {/* Background Blur */}
            <div className="absolute top-[-120px] left-[-100px] w-[260px] h-[260px] bg-[#1565C0]/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-[-120px] right-[-100px] w-[260px] h-[260px] bg-[#1565C0]/10 rounded-full blur-[80px]" />

            {/* Small Label */}
            <span className="relative z-10 inline-block text-[#1565C0] text-[16px] font-bold mb-5">
              My Noventra
            </span>

            <h2 className="relative z-10 text-[#07152f] text-[36px] md:text-[40px]  leading-[1.12] max-w-[850px] mx-auto mb-6">
              Understand How{" "}
              <span className="text-[#1565C0]">Software Drivers</span>{" "}
              Help Your Computer Work
            </h2>

            {/* Description */}
            <p className="relative z-10 text-[#556577] text-[17px] leading-8 max-w-[760px] mx-auto mb-10">
              Explore easy learning content about display, audio, WiFi, printer,
              USB, Bluetooth, storage, and other software driver topics without
              confusing technical language.
            </p>

            {/* Button */}
            <Link
              to="/about"
              className="relative z-10 inline-flex items-center justify-center gap-4 h-[60px] px-10 rounded-full bg-[#1565C0] text-white text-[17px] font-bold shadow-[0_12px_30px_rgba(21,101,192,0.20)] hover:bg-[#0f55a5] transition"
            >
              Learn More
              <span className="w-10 h-10 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
                <ArrowUpRight size={22} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllAboutDrivers;