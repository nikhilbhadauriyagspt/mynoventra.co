import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Search,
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
} from 'lucide-react';

import { Link, useLocation } from 'react-router-dom';

const services = [
  {
    category: 'The System Foundation',
    subtitle: 'Essential Drivers',
    icon: Cpu,
    description: 'Basic driver topics for everyday system understanding.',
    items: [
      { name: 'Chipset Driver', desc: 'Core system link', icon: Cpu, path: '/drivers/chipset' },
      { name: 'Graphics Driver', desc: 'Display visuals', icon: Monitor, path: '/drivers/graphics' },
      { name: 'Audio Driver', desc: 'Sound output', icon: Volume2, path: '/drivers/audio' },
      { name: 'Network Driver', desc: 'WiFi & internet', icon: Wifi, path: '/drivers/network' },
    ],
  },
  {
    category: 'Internal Control',
    subtitle: 'Hardware Drivers',
    icon: Settings,
    description: 'Simple learning topics for internal device connections.',
    items: [
      { name: 'Storage Controller', desc: 'SSD & HDD', icon: HardDrive, path: '/drivers/storage' },
      { name: 'USB Support', desc: 'Port behavior', icon: Usb, path: '/drivers/usb' },
      { name: 'Bluetooth Driver', desc: 'Wireless devices', icon: 'Bluetooth', path: '/drivers/bluetooth' },
      { name: 'Input Drivers', desc: 'Keyboard & touchpad', icon: Keyboard, path: '/drivers/input' },
    ],
  },
  {
    category: 'External Access',
    subtitle: 'Peripheral Drivers',
    icon: Usb,
    description: 'Educational topics for connected external devices.',
    items: [
      { name: 'Printer Driver', desc: 'Print behavior', icon: Printer, path: '/drivers/printer' },
      { name: 'Scanner Support', desc: 'Scan basics', icon: ScanLine, path: '/drivers/scanner' },
      { name: 'Webcam Driver', desc: 'Camera access', icon: Webcam, path: '/drivers/webcam' },
    ],
  },
  {
    category: 'System Layer',
    subtitle: 'Advanced Topics',
    icon: ShieldCheck,
    description: 'Simple explanations of deeper system driver topics.',
    items: [
      { name: 'BIOS/UEFI', desc: 'Startup basics', icon: Settings, path: '/drivers/bios' },
      { name: 'Security Drivers', desc: 'Safe system access', icon: ShieldCheck, path: '/drivers/security' },
      { name: 'Monitor Driver', desc: 'Screen settings', icon: Tv, path: '/drivers/monitor' },
      { name: 'Advanced Display', desc: 'Visual stability', icon: Monitor, path: '/drivers/advanced' },
    ],
  },
];

const BluetoothIcon = ({ size = 14, ...props }) => (
  <svg
    {...props}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m7 7 10 10-5 5V2l5 5L7 17" />
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  const allDriverItems = services.flatMap((service) =>
    service.items.map((item) => ({
      ...item,
      category: service.subtitle,
    }))
  );

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = allDriverItems
        .filter(
          (item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6);

      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsServicesOpen(false);
    setIsMenuOpen(false);
    setSearchQuery('');
    setIsSearchFocused(false);
  }, [location]);

  return (
    <header className="w-full bg-[#f5f5f5] border-b border-[#e5e5e5] font-['Poppins'] relative z-50">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-14">
        <div className="h-[92px] flex items-center justify-between">

          {/* LEFT LOGO */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/logo-rok.avif"
              alt="Charming Tutor"
              className="h-10 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden xl:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <div key={index} className="relative group">
                <Link
                  to={link.path}
                  className={`flex items-center gap-1 text-[16px] font-medium transition ${
                    location.pathname === link.path
                      ? 'text-[#1565C0]'
                      : 'text-[#1f1f1f] hover:text-[#1565C0]'
                  }`}
                >
                  {link.name}

                
                </Link>
              </div>
            ))}

            {/* DRIVERS DROPDOWN */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center gap-1 text-[16px] font-medium text-[#1f1f1f] hover:text-[#1565C0] transition"
              >
                Drivers
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    isServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-6 w-[900px] bg-white rounded-[20px] border border-[#ececec] shadow-[0_20px_70px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden ${
                  isServicesOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible translate-y-4'
                }`}
              >
                <div className="grid grid-cols-4 gap-8 p-8">
                  {services.map((service, idx) => (
                    <div key={idx}>
                      <h4 className="text-[13px] font-bold uppercase tracking-wide text-[#1565C0] mb-5">
                        {service.subtitle}
                      </h4>

                      <div className="space-y-4">
                        {service.items.map((item, itemIdx) => {
                          const ItemIcon =
                            item.name === 'Bluetooth Driver'
                              ? BluetoothIcon
                              : item.icon;

                          return (
                            <Link
                              key={itemIdx}
                              to={item.path}
                              className="flex items-center gap-3 text-[14px] text-[#555] hover:text-[#1565C0] transition"
                            >
                              <div className="w-9 h-9 rounded-full bg-[#f5f0ff] flex items-center justify-center">
                                <ItemIcon size={15} />
                              </div>

                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-[11px] text-[#999]">
                                  {item.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-6">

            {/* SEARCH */}
            <div
              className="hidden md:flex relative"
              ref={searchRef}
            >
              <button
                onClick={() => setIsSearchFocused(!isSearchFocused)}
                className="text-[#1565C0]"
              >
                <Search size={22} />
              </button>

              {/* SEARCH BOX */}
              <div
                className={`absolute right-0 top-[45px] w-[320px] transition-all duration-300 ${
                  isSearchFocused
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-2'
                }`}
              >
                <div className="bg-white border border-[#ececec] rounded-[16px] p-4 shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search drivers..."
                      className="w-full h-[50px] rounded-full border border-[#e5e5e5] pl-12 pr-5 text-[14px] outline-none focus:border-[#1565C0]"
                    />

                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999]"
                    />
                  </div>

                  {suggestions.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {suggestions.map((item, idx) => {
                        const ItemIcon =
                          item.icon === 'Bluetooth'
                            ? BluetoothIcon
                            : item.icon;

                        return (
                          <Link
                            key={idx}
                            to={item.path}
                            className="flex items-center gap-3 p-3 rounded-[12px] hover:bg-[#f8f8f8] transition"
                          >
                            <div className="w-10 h-10 rounded-full bg-[#f5f0ff] text-[#1565C0] flex items-center justify-center">
                              <ItemIcon size={16} />
                            </div>

                            <div>
                              <p className="text-[13px] font-medium text-[#222]">
                                {item.name}
                              </p>

                              <p className="text-[11px] text-[#888]">
                                {item.category}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* BUTTON */}
            <Link
              to="/ask"
              className="hidden sm:flex items-center justify-center h-[64px] px-10 rounded-[4px] bg-[#1565C0] text-white text-[18px] font-semibold hover:bg-[#5c28be] transition"
            >
              Learn More
            </Link>

            {/* MOBILE MENU */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden text-[#222]"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`xl:hidden fixed inset-0 bg-white z-[60] transition-all duration-500 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex items-center justify-between border-b border-[#ececec]">
          <img
            src="/logo-rok.avif"
            alt="Logo"
            className="h-10 w-auto"
          />

          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-[#222]"
          >
            <X size={28} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto h-[calc(100vh-90px)]">
          <div className="space-y-6">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-[20px] font-semibold text-[#222]"
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-8 border-t border-[#ececec]">
              <p className="text-[12px] uppercase tracking-[2px] font-bold text-[#1565C0] mb-5">
                Drivers
              </p>

              <div className="space-y-6">
                {services.map((service, idx) => (
                  <div key={idx}>
                    <h4 className="text-[15px] font-semibold mb-3">
                      {service.subtitle}
                    </h4>

                    <div className="grid grid-cols-2 gap-3">
                      {service.items.map((item, itemIdx) => (
                        <Link
                          key={itemIdx}
                          to={item.path}
                          onClick={() => setIsMenuOpen(false)}
                          className="text-[13px] text-[#666]"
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
              onClick={() => setIsMenuOpen(false)}
              className="w-full h-[58px] rounded-[8px] bg-[#1565C0] text-white flex items-center justify-center text-[16px] font-semibold mt-8"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;