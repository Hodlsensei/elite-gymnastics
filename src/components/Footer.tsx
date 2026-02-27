import { Link } from "react-router-dom";
import { Phone, MapPin, Mail, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-black mb-4">
              ELITE<span className="text-gradient-gold"> GYMNASTICS</span>
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Inspiring excellence through gymnastics since 2010. Building strength, confidence, and champions.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center text-gold hover:bg-gold hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center text-gold hover:bg-gold hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: "/about", label: "About Us" },
                { to: "/programs", label: "Programs" },
                { to: "/schedule", label: "Schedule" },
                { to: "/gallery", label: "Gallery" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-primary-foreground/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-bold text-gold mb-4">Programs</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/70">
              <li>Kids Gymnastics</li>
              <li>Teen Gymnastics</li>
              <li>Adult Gymnastics</li>
              <li>Competitive Training</li>
              <li>Private Coaching</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-gold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>Rua das Flores, 452<br />Pinheiros, São Paulo - SP<br />05419-001, Brasil</span>
              </li>
              <li>
                <a href="tel:+5511987654321" className="flex items-center gap-2 hover:text-gold transition-colors">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  +55 11 98765-4321
                </a>
              </li>
              <li>
                <a href="mailto:info@elitegymnastics.com" className="flex items-center gap-2 hover:text-gold transition-colors">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  info@elitegymnastics.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-light/30 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} Elite Gymnastics. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
