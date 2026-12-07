import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import assets from "../assets/assets";

const Footer = () => {
  const quickLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
  ];

  const supportLinks = [
    ["Contact", "#contact"],
    ["Booking", "/login"],
    ["Privacy Policy", "#privacy"],
  ];

  const socials = [
    { icon: <FaInstagram />, link: "#", label: "Instagram" },
    { icon: <FaFacebookF />, link: "#", label: "Facebook" },
    { icon: <FaTiktok />, link: "#", label: "TikTok" },
    { icon: <FaWhatsapp />, link: "#", label: "WhatsApp" },
  ];

  return (
    <footer className="relative isolate  overflow-hidden bg-black text-white">
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col gap-5 lg:grid  py-12  lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.2fr] lg:items-center lg:gap-8 lg:py-14">
          <div className="lg:col-span-1">
            <img
              src={assets.HairPlace}
              alt="Pheeky Hair Place"
              className="w-40 object-contain lg:w-52"
            />
          </div>

          <div className="py-2 lg:py-5">
            <h3 className="mb-5 text-[18px] font-semibold sm:text-sm">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-white/70 sm:text-sm">
              {quickLinks.map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="transition-colors hover:text-[#f3a1b8]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="py-2  lg:py-5 lg:pr-5">
            <h3 className="mb-5 text-[18px] font-semibold sm:text-sm">
              Support
            </h3>

            <ul className="space-y-3 text-sm text-white/70 sm:text-sm">
              {supportLinks.map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="transition-colors hover:text-[#f3a1b8]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2  pt-7 lg:col-span-1  lg:py-5 lg:pt-5">
            <h3 className="mb-2 text-[18px] font-semibold">Stay Connected</h3>

            <p className="mb-5 max-w-xs text-sm leading-6 text-white/65">
              Follow us for beauty tips and updates.
            </p>

            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  aria-label={social.label}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3a1b8] text-sm text-[#211516] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-[#e995ae]/40 py-5 text-center">
          <p className="text-[9px] leading-5 tracking-wide text-white/60 sm:text-xs">
            © {new Date().getFullYear()} PHEEKY HAIR PLACE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-20  hidden lg:hidden -right-20 -z-0 h-36 w-36 rounded-full border-[7px] border-[#e995ae] bg-[#f5b2c5] sm:-bottom-28 sm:-right-28 sm:h-56 sm:w-56 lg:-bottom-36 lg:-right-28 lg:h-64 lg:w-64">
        <div className="absolute inset-2 rounded-full border border-[#b96f88]/60" />
      </div>
    </footer>
  );
};

export default Footer;
