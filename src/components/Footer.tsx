import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Brand */}
          <div>
            <h2 className="text-5xl font-light leading-none">
              PHEEKY
              <br />
              HAIR PLACE
            </h2>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/70">
              Redefining beauty through luxury hair styling, premium wigs,
              flawless installations, and world-class craftsmanship.
            </p>

            <div className="flex items-center gap-5 mt-8 text-lg">
              <a
                href="#"
                className="hover:text-primary transition-colors duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="hover:text-primary transition-colors duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="hover:text-primary transition-colors duration-300"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="hover:text-primary transition-colors duration-300"
              >
                <FiMail />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold">
              Collections
            </h3>

            <ul className="mt-6 space-y-4 text-white/70">
              <li>
                <a href="#" className="transition hover:text-primary">
                  Luxury Wigs
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-primary">
                  Ready-to-Wear
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-primary">
                  Hair Extensions
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-primary">
                  Hair Care
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold">
              Services
            </h3>

            <ul className="mt-6 space-y-4 text-white/70">
              <li>
                <a href="#" className="transition hover:text-primary">
                  Wig Installation
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-primary">
                  Bridal Styling
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-primary">
                  Hair Treatment
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-primary">
                  Consultations
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold">
              Visit Us
            </h3>

            <div className="mt-6 space-y-4 leading-7 text-white/70">
              <p>
                Ogbomoso,
                <br />
                Oyo State, Nigeria
              </p>

              <p>+234 XXX XXX XXXX</p>

              <p>hello@pheekyhairplace.com</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-24 flex flex-col items-center justify-between border-t border-primary/40 pt-6 text-xs text-white/60 md:flex-row">
          <p>© 2026 PHEEKY HAIR PLACE. BEAUTY IN EVERY STRAND.</p>

          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="transition hover:text-primary">
              Privacy Policy
            </a>

            <a href="#" className="transition hover:text-primary">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
