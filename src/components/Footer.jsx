import { Mail, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Ask Us", path: "/ask" },
  ];

  const driverTopics = [
    { name: "Display & Graphics Basics", path: "/drivers/graphics" },
    { name: "Sound & Audio Drivers", path: "/drivers/audio" },
    { name: "WiFi & Network Drivers", path: "/drivers/network" },
    { name: "Printer Driver Information", path: "/drivers/printer" },
    { name: "Advanced Display Support", path: "/drivers/advanced" },
  ];

  const policies = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Disclaimer", path: "/disclaimer" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  const LinkList = ({ title, links }) => (
    <div>
      <h3 className="text-[22px] font-bold text-[#111] mb-9">
        {title}
      </h3>

      <div className="space-y-5">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="group flex items-center gap-2 text-[#4b5563] hover:text-[#1565C0] text-[16px] transition"
          >
            <ArrowRight
              size={15}
              className="text-[#1565C0] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all"
            />
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="relative w-full bg-white font-['Poppins'] overflow-hidden border-t border-[#e5e7eb]">
      {/* Light Grid Background */}
      <div className="absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-[size:28px_28px]" />

      <div className="relative z-10 max-w-[1700px] mx-auto px-6 lg:px-12 pt-10 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          
          {/* Logo + About */}
          <div>
            <Link to="/" className="inline-block mb-8">
              <img
                src="/logo-rok.avif"
                alt="Charming Tutor"
                width="194"
                height="48"
                className="h-18 w-auto object-contain"
              />
            </Link>

            <p className="text-[#4b5563] text-[16px] leading-8 max-w-[360px] mb-7">
              Charming Tutor is an educational website that explains driver
              basics, device connections, and everyday computer hardware
              topics in simple and easy-to-read language.
            </p>

            <Link
              to="/ask"
              className="inline-flex items-center justify-center gap-2 bg-[#1565C0] text-white px-7 py-3 rounded-[6px] text-[15px] font-semibold hover:bg-[#0f55a5] transition shadow-sm"
            >
              Learn More
              <ArrowRight size={17} />
            </Link>
          </div>

          <LinkList title="Useful Links" links={quickLinks} />

          <LinkList title="Driver Topics" links={driverTopics} />

          {/* Policies + Mail */}
          <div>
            <LinkList title="Policies" links={policies} />

            <div className="mt-9 flex items-start gap-5">
              <div className="w-[58px] h-[58px] rounded-[6px] bg-[#1565C0] text-white flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>

              <div>
                <h4 className="text-[20px] font-bold text-[#111] mb-1">
                  Your Email
                </h4>

                <a
                  href="mailto:info@charmingtutor.co"
                  className="text-[#4b5563] text-[15px] hover:text-[#1565C0] transition"
                >
                  info@charmingtutor.co
                </a>
              </div>
            </div>

           
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-5 pt-7 border-t border-[#e5e7eb] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[#4b5563] text-[14px]">
            © {currentYear} Charming Tutor. All rights reserved.
          </p>

          <p className="text-[#4b5563] text-[13px]">
            Educational information only. No software downloads or installation services.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;