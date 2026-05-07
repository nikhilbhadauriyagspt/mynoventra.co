import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Grid3X3,
  Cpu,
  Settings,
  Usb,
  ShieldCheck,
  Monitor,
  Volume2,
  Wifi,
  HardDrive,
  Keyboard,
  Printer,
  ScanLine,
  Webcam,
  Tv,
  Home as HomeIcon,
  Info,
  ArrowUpRight,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

const services = [
  {
    subtitle: "Essential Drivers",
    items: [
      { name: "Chipset Driver", desc: "Core system link", icon: Cpu, path: "/drivers/chipset" },
      { name: "Graphics Driver", desc: "Display visuals", icon: Monitor, path: "/drivers/graphics" },
      { name: "Audio Driver", desc: "Sound output", icon: Volume2, path: "/drivers/audio" },
      { name: "Network Driver", desc: "WiFi & internet", icon: Wifi, path: "/drivers/network" },
    ],
  },
  {
    subtitle: "Hardware Drivers",
    items: [
      { name: "Storage Controller", desc: "SSD & HDD", icon: HardDrive, path: "/drivers/storage" },
      { name: "USB Support", desc: "Port behavior", icon: Usb, path: "/drivers/usb" },
      { name: "Bluetooth Driver", desc: "Wireless devices", icon: Settings, path: "/drivers/bluetooth" },
      { name: "Input Drivers", desc: "Keyboard & touchpad", icon: Keyboard, path: "/drivers/input" },
    ],
  },
  {
    subtitle: "Peripheral Drivers",
    items: [
      { name: "Printer Driver", desc: "Print behavior", icon: Printer, path: "/drivers/printer" },
      { name: "Scanner Support", desc: "Scan basics", icon: ScanLine, path: "/drivers/scanner" },
      { name: "Webcam Driver", desc: "Camera access", icon: Webcam, path: "/drivers/webcam" },
    ],
  },
  {
    subtitle: "Advanced Topics",
    items: [
      { name: "BIOS/UEFI", desc: "Startup basics", icon: Settings, path: "/drivers/bios" },
      { name: "Security Drivers", desc: "Safe system access", icon: ShieldCheck, path: "/drivers/security" },
      { name: "Monitor Driver", desc: "Screen settings", icon: Tv, path: "/drivers/monitor" },
      { name: "Advanced Display", desc: "Visual stability", icon: Monitor, path: "/drivers/advanced" },
    ],
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const location = useLocation();
  const categoryRef = useRef(null);
  const searchRef = useRef(null);

  const allDriverItems = services.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      group: group.subtitle,
    }))
  );

  const filteredDrivers = allDriverItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navLinks = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "About", path: "/about", icon: Info },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setIsCategoryOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsCategoryOpen(false);
    setIsSearchOpen(false);
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header className="w-full bg-white border-t-[2px] border-[#0b2b4c] border-b border-[#eeeeee] font-['Poppins'] relative z-50">
      <div className="max-w-[1700px] mx-auto px-5 lg:px-10">
        <div className="h-[88px] flex items-center justify-between gap-10">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/logo-rok.avif"
              alt="Learn Basics Hub"
              className="h-12 md:h-14 w-auto object-contain"
            />
          </Link>

          {/* Search */}
          <div className="hidden md:block flex-1 max-w-[460px] relative" ref={searchRef}>
            <div className="h-[60px] bg-[#f4f4f4] rounded-[5px] flex items-center px-5">
              <input
                type="text"
                placeholder="Search driver topics..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="w-full bg-transparent outline-none text-[15px] text-[#333] placeholder:text-[#777]"
              />
              <Search size={26} className="text-[#0074d9]" />
            </div>

            <div
              className={`absolute top-full left-0 mt-3 w-full bg-white border border-[#eeeeee] rounded-[16px] shadow-[0_18px_50px_rgba(0,0,0,0.12)] overflow-hidden transition-all duration-300 ${
                isSearchOpen
                  ? "opacity-100 visible translate-y-0"
                  : "opacity-0 invisible translate-y-3"
              }`}
            >
              <div className="max-h-[360px] overflow-y-auto p-3">
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={index}
                        to={item.path}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f4f9ff] transition"
                      >
                        <span className="w-10 h-10 rounded-full bg-[#eaf4ff] text-[#0074d9] flex items-center justify-center">
                          <Icon size={17} />
                        </span>
                        <span>
                          <span className="block text-[14px] font-semibold text-[#1f2937]">
                            {item.name}
                          </span>
                          <span className="block text-[12px] text-[#7b8794]">
                            {item.group} · {item.desc}
                          </span>
                        </span>
                      </Link>
                    );
                  })
                ) : (
                  <p className="p-4 text-[14px] text-[#777]">
                    No driver topic found.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-6">
            {/* Desktop Nav */}
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-2 text-[15px] font-medium transition ${
                      location.pathname === link.path
                        ? "text-[#0074d9]"
                        : "text-[#1f2937] hover:text-[#0074d9]"
                    }`}
                  >
                    <Icon size={20} />
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Category */}
            <div className="relative" ref={categoryRef}>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center gap-2 text-[#0b2447] text-[16px] font-medium hover:text-[#0074d9] transition"
              >
                <Grid3X3 size={22} strokeWidth={2.4} />
                Drivers
              </button>

              <div
                className={`absolute top-full right-0 mt-7 w-[900px] bg-white rounded-[18px] border border-[#ececec] shadow-[0_18px_60px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden ${
                  isCategoryOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible translate-y-4"
                }`}
              >
                <div className="grid grid-cols-4 gap-7 p-8">
                  {services.map((service, idx) => (
                    <div key={idx}>
                      <h4 className="text-[12px] font-bold uppercase tracking-wide text-[#0074d9] mb-4">
                        {service.subtitle}
                      </h4>

                      <div className="space-y-3">
                        {service.items.map((item, itemIdx) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={itemIdx}
                              to={item.path}
                              className="flex items-center gap-3 rounded-xl p-2 hover:bg-[#f4f9ff] transition"
                            >
                              <span className="w-9 h-9 rounded-full bg-[#eaf4ff] text-[#0074d9] flex items-center justify-center">
                                <Icon size={16} />
                              </span>
                              <span>
                                <span className="block text-[14px] font-semibold text-[#1f2937]">
                                  {item.name}
                                </span>
                                <span className="block text-[11px] text-[#7b8794]">
                                  {item.desc}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link
              to="/ask"
              className="inline-flex items-center gap-3 h-[54px] px-6 rounded-full bg-[#1565C0] text-white text-[15px] font-bold shadow-md hover:bg-[#0d4fa0] transition"
            >
              Learn More
              <span className="w-8 h-8 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
                <ArrowUpRight size={18} />
              </span>
            </Link>          </div>

          {/* Mobile Toggle */}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden fixed inset-0 bg-white z-[80] transition-all duration-500 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-[82px] px-6 flex items-center justify-between border-b border-[#eeeeee]">
          <img src="/logo-rok.avif" alt="Logo" className="h-11 w-auto" />
          <button onClick={() => setIsMenuOpen(false)}>
            <X size={28} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto h-[calc(100vh-82px)]">
          <div className="mb-7 h-[54px] bg-[#f4f4f4] rounded-[6px] flex items-center px-4">
            <input
              type="text"
              placeholder="Search driver topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent outline-none text-[14px]"
            />
            <Search size={22} className="text-[#0074d9]" />
          </div>

          <div className="space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-[20px] font-semibold text-[#1f2937]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-7 border-t border-[#eeeeee]">
            <p className="text-[12px] uppercase tracking-[2px] font-bold text-[#0074d9] mb-5">
              Driver Categories
            </p>

            <div className="space-y-6">
              {services.map((service, idx) => (
                <div key={idx}>
                  <h4 className="text-[15px] font-semibold mb-3 text-[#111827]">
                    {service.subtitle}
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    {service.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="text-[13px] text-[#5f6b7a] bg-[#f7f9fc] rounded-lg px-3 py-3"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/ask"
            className="mt-8 w-full h-[56px] rounded-full bg-[#1565C0] text-white flex items-center justify-center gap-3 text-[16px] font-bold shadow-lg"
          >
            Learn More
            <span className="w-9 h-9 rounded-full bg-white text-[#1565C0] flex items-center justify-center">
              <ArrowUpRight size={20} />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;