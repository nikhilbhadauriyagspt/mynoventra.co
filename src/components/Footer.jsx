import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const aboutLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Ask Us", path: "/ask" },
  ];

  const driverTopics = [
    { name: "Display & Graphics", path: "/drivers/graphics" },
    { name: "Sound & Audio", path: "/drivers/audio" },
    { name: "WiFi & Network", path: "/drivers/network" },
    { name: "Printer Drivers", path: "/drivers/printer" },
    { name: "USB & Bluetooth", path: "/drivers/usb" },
  ];

  const policies = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Disclaimer", path: "/disclaimer" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  const LinkColumn = ({ title, links }) => (
    <div>
      <h3 className="text-[#111827] text-[18px] font-bold mb-6">
        {title}
      </h3>

      <div className="space-y-4">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="block text-[#4b5563] text-[15px] hover:text-[#1565C0] transition"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="w-full bg-[#f7f8fb] font-['Poppins'] overflow-hidden border-t border-[#edf0f5]">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <LinkColumn title="Useful Links" links={aboutLinks} />
          <LinkColumn title="Driver Topics" links={driverTopics} />
          <LinkColumn title="Policies" links={policies} />

          <div className="lg:text-center">
            <Link to="/" className="inline-block mb-7">
              <img
                src="/logo-rok.avif"
                alt="My Noventra"
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="text-[#4b5563] text-[15px] leading-7 max-w-[360px] lg:mx-auto mb-6">
              Simple educational content about software drivers and computer
              hardware topics.
            </p>

            <a
              href="mailto:info@mynoventra.co"
              className="inline-flex items-center gap-2 text-[#4b5563] text-[15px] hover:text-[#1565C0] transition"
            >
              <Mail size={17} />
              info@mynoventra.co
            </a>

          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#e5e7eb] text-center">
          <p className="text-[#4b5563] text-[14px]">
            © {currentYear} My Noventra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;