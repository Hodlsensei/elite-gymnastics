import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BookingModal from "@/components/BookingModal";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/programs", label: "Programs" },
  { to: "/schedule", label: "Schedule" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-navy-light/30">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="hidden md:flex items-center justify-end py-1.5 text-sm text-gold-light border-b border-navy-light/20">
          <a href="tel:+5511987654321" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone className="w-3.5 h-3.5" />
            +55 11 98765-4321
          </a>
        </div>

        {/* Main nav */}
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-heading font-black text-primary-foreground tracking-tight">
              ELITE<span className="text-gradient-gold"> GYMNASTICS</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === link.to
                    ? "text-gold bg-navy-light/40"
                    : "text-primary-foreground/80 hover:text-gold hover:bg-navy-light/20"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => setBookingOpen(true)}
              className="ml-3 px-5 py-2 bg-gold text-primary font-semibold text-sm rounded-md hover:bg-gold-light transition-colors shadow-gold"
            >
              Book a Free Trial
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-primary-foreground p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-primary border-t border-navy-light/20 overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? "text-gold bg-navy-light/40"
                      : "text-primary-foreground/80 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a href="tel:+5511987654321" className="px-4 py-3 text-gold-light text-sm flex items-center gap-2">
                <Phone className="w-4 h-4" /> +55 11 98765-4321
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </header>
  );
};

export default Header;
