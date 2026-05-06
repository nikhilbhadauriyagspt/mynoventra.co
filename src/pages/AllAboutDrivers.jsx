import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Troubleshooting from '../components/drivers/Troubleshooting';
import FAQSection from '../components/drivers/FAQSection';
import { blogPosts } from '../blogData';
import {
  ArrowRight,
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
      <section className="w-full bg-white overflow-hidden font-['Poppins'] py-24 px-6">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE AREA */}
          <div className="relative min-h-[560px]">
            <div className="absolute left-0 top-0 w-[78%] h-[390px] rounded-[22px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
              <img
                src="/chipset.avif"
                alt="Drivers and system hardware"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-0 w-[58%] h-[280px] rounded-[18px] overflow-hidden border-[10px] border-white shadow-[0_18px_45px_rgba(0,0,0,0.14)]">
              <img
                src="/bios.avif"
                alt="Learning about drivers"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute left-[40px] bottom-[55px] bg-[#1565C0] text-white rounded-[10px] px-8 py-6 shadow-xl">
              <p className="text-[34px] font-extrabold leading-none">Driver</p>
              <p className="text-[15px] mt-2 text-white/90">Learning Basics</p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-[660px]">
            <span className="inline-flex items-center px-5 py-3 bg-[#1565C0] text-white text-[17px] font-medium rounded-[4px] shadow-md border border-white outline outline-1 outline-[#1565C0] mb-7">
              Why It Matters
            </span>

            <h2 className="text-[42px] md:text-[40px] font-extrabold leading-[1.12] text-[#111] mb-7">
              Why{" "}
              <span className="relative inline-block text-[#ff951c]">
                Drivers
                <span className="absolute left-0 right-0 -bottom-0.5 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
              </span>{" "}
              Matter for Your Computer
            </h2>

            <p className="text-[#5f4f58] text-[17px] leading-8 mb-10">
              Drivers help your computer understand the hardware connected to it.
              They work quietly in the background, so your screen, sound, internet,
              printer, USB devices, and other parts can respond properly.
            </p>

            <div className="space-y-8">
              {[
                { title: "System Communication", value: "55%" },
                { title: "Performance Support", value: "75%" },
                { title: "Hardware Compatibility", value: "95%" },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[#111] text-[17px] font-bold">
                      {item.title}
                    </h3>

                    <span className="text-[#1565C0] text-[16px] font-bold">
                      {item.value}
                    </span>
                  </div>

                  <div className="w-full h-[11px] bg-[#f0ecf8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1565C0] rounded-full"
                      style={{ width: item.value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      {/* Driver Categories */}
      <section
        id="category"
        className="relative py-24 bg-white overflow-hidden font-['Poppins']"
      >
        <div className="relative z-10 max-w-[1600px] mx-auto px-6">

          {/* Heading */}
          <div className="max-w-[760px] mb-12">
            <span className="inline-flex items-center px-5 py-3 bg-[#1565C0] text-white text-[18px] font-medium rounded-[4px] shadow-md border border-white outline outline-1 outline-[#1565C0] mb-7">
              Driver Topics
            </span>

            <h2 className="text-[42px] md:text-[40px] font-extrabold leading-[1.12] text-[#111]">
              Our Popular{" "}
              <span className="relative inline-block text-[#ff951c]">
                Drivers
                <span className="absolute left-0 right-0 -bottom-2 h-[5px] bg-[#ff951c] rounded-full rotate-[-2deg]" />
              </span>
            </h2>
          </div>

          {/* Selection Tabs */}
          <div className="flex flex-wrap gap-4 mb-14">
            {driverTypes.map((tab) => {
              const isActive = activeType === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveType(tab.id)}
                  className={`px-7 py-3 rounded-full text-[15px] font-semibold whitespace-nowrap transition ${isActive
                    ? "bg-[#1565C0] text-white shadow-lg"
                    : "bg-[#f4efff] text-[#1565C0] hover:bg-[#1565C0] hover:text-white"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">
            {activeGroup?.items?.slice(0, 4).map((item, index) => (
              <Link
                key={index}
                to={getLinkPath(item.title)}
                className="group bg-white rounded-[16px] border border-[#e7e7e7] overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(0,0,0,0.12)]"
              >
                <div className="relative h-[230px] overflow-hidden">
                  <img
                    src={imageMap[item.title]}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />


                </div>

                <div className="p-7">


                  <h3 className="text-[#111] text-[22px] font-bold leading-snug mb-4">
                    {item.title}
                  </h3>

                  <p className="text-[#666] text-[15px] leading-7 line-clamp-3">
                    {item.content}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#e7e7e7] flex items-center justify-between text-[#777] text-[14px]">
                    <span>Read More</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />

      {/* CTA Section */}
      <section className="w-full bg-white py-16 px-6 font-['Poppins']">
        <div className="max-w-[1100px] mx-auto">
          <div className="bg-white border border-[#e5e7eb] rounded-[22px] shadow-[0_18px_45px_rgba(0,0,0,0.08)] px-6 md:px-12 py-12 text-center">

            <span className="inline-flex items-center px-5 py-2 bg-[#1565C0] text-white text-[15px] font-medium rounded-[4px] mb-5">
              Driver Learning Guide
            </span>

            <h2 className="text-[#111] text-[34px] md:text-[46px] leading-tight mb-5">
              Learn About Drivers with Charming Tutor
            </h2>

            <p className="text-[#5f6470] text-[16px] leading-8 max-w-[760px] mx-auto mb-8">
              Explore simple driver information that helps you understand how your
              computer works with sound, display, internet, printers, USB devices,
              and other connected hardware.
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center justify-center bg-[#1565C0] text-white px-10 py-4 rounded-[6px] font-semibold shadow-md hover:bg-[#0f55a5] transition"
            >
              Learn More
            </Link>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AllAboutDrivers;