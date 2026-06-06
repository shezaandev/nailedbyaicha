import { useState, useEffect } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const desktopLinks = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Meet Aicha", id: "meet-aicha" },
    { name: "Gallery", id: "gallery" },
    { name: "Style Finder", id: "style-finder" },
    { name: "Policies", id: "policies" },
    { name: "Care Guide", id: "care-guide" },
  ];

  const mobileLinks = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Meet Aicha", id: "meet-aicha" },
    { name: "Gallery", id: "gallery" },
    { name: "Style Finder", id: "style-finder" },
    { name: "Policies", id: "policies" },
    { name: "Care Guide", id: "care-guide" },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "glass-nav py-4 shadow-sm border-rose-border"
            : "bg-transparent py-6 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Logo */}
            <div
              className="flex items-center cursor-pointer group"
              style={{ gap: "10px" }}
              onClick={() => scrollToSection("home")}
              id="nav-logo"
            >
              {/* Replace with the actual uploaded logo image path */}
              <img
                src="/images/logo.jpg"
                alt="Nailed by Aicha"
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-cover rounded-lg border border-[#EDD9DC] shadow-sm"
              />
              <div className="flex items-baseline space-x-1">
                <span className="playfair italic text-3xl text-[#C9848D] tracking-tight transition-transform duration-300 group-hover:scale-105">
                  Nailed
                </span>
                <span className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal">
                  by Aicha
                </span>
              </div>
            </div>

            {/* Center: Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              {desktopLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  id={`nav-link-${link.id}`}
                  className="font-sans text-sm font-medium text-muted-text hover:text-deep-rose transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-dusty-rose transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* Right: Instagram + Book Now Button */}
            <div className="hidden md:flex items-center space-x-5">
              <a
                href="https://www.instagram.com/nailedbyaicha_"
                target="_blank"
                rel="noreferrer"
                id="navbar-instagram-icon"
                className="text-muted-text hover:text-deep-rose transition-colors p-2 rounded-full hover:bg-blush/50"
                aria-label="Visit Aicha on Instagram"
              >
                <Instagram size={20} />
              </a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onBookClick}
                id="nav-book-now-button"
                className="bg-deep-rose text-warm-white font-sans text-xs font-semibold tracking-wider uppercase py-3 px-6 rounded-full shadow-md hover:bg-deep-rose/90 transition-all duration-300"
              >
                Let's create something beautiful &rarr;
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-3">
              <a
                href="https://www.instagram.com/nailedbyaicha_"
                target="_blank"
                rel="noreferrer"
                id="navbar-mobile-instagram"
                className="text-muted-text hover:text-deep-rose transition-colors p-2"
              >
                <Instagram size={20} />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                id="nav-hamburger"
                className="text-muted-text hover:text-deep-rose transition-colors p-2 rounded-lg"
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide-down drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              id="mobile-drawer"
              className="md:hidden bg-blush border-b border-rose-border overflow-hidden absolute top-full left-0 right-0 shadow-lg"
            >
              <div className="px-4 pt-4 pb-6 space-y-3">
                {mobileLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    id={`mobile-nav-link-${link.id}`}
                    className="block w-full text-left font-sans text-base font-semibold text-charcoal py-3 px-4 rounded-xl hover:bg-warm-white/60 transition-all"
                  >
                    {link.name}
                  </button>
                ))}
                <div className="pt-4 border-t border-rose-border/50 flex flex-col space-y-3">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onBookClick();
                    }}
                    id="mobile-nav-book"
                    className="w-full bg-deep-rose text-warm-white text-center font-sans py-4 px-6 rounded-xl font-bold tracking-wide shadow-md hover:bg-deep-rose/90 active:scale-95 transition-all text-xs uppercase"
                  >
                    Let's create something beautiful &rarr;
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
