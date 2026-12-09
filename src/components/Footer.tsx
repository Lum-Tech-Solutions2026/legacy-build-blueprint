import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/lumtech-logo-dark.png";
import cidbLogoWebp from "@/assets/cidb-logo.webp";
import cidbLogoPng from "@/assets/cidb-logo.png";
import nhbrcLogoWebp from "@/assets/nhbrc-logo.webp";
import nhbrcLogoPng from "@/assets/nhbrc-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerServices = [
    { label: "Residential Construction", slug: "residential-construction" },
    { label: "Commercial Construction", slug: "commercial-construction" },
    { label: "Home Renovations & Extensions", slug: "home-renovations-extensions" },
    { label: "Roofing & Waterproofing", slug: "roofing-waterproofing" },
    { label: "Tiling & Painting", slug: "tiling-painting" },
    { label: "Project Management", slug: "project-management" },
    { label: "Turnkey Project Solutions", slug: "turnkey-project-solutions" },
    { label: "Architectural Drawings & BOQs", slug: "architectural-drawings-boq" },
    { label: "Precast Homes & Rental Units", slug: "precast-construction" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logo} alt="Lum Tech Building Solutions logo" className="h-12 w-auto" />
            </div>
            <p className="text-gray-300 font-open-sans">
              Over 10 years of experience in delivering exceptional building services. 
              NHBRC registered for your peace of mind.
            </p>
            <p className="text-accent font-open-sans italic text-sm border-l-2 border-accent pl-3">
              Our mission: to build lasting structures and lasting relationships through quality
              craftsmanship, integrity, and exceptional service.
            </p>
            <a
              href="https://facebook.com/Lumtechbuildingsolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lum Tech Building Solutions on Facebook"
              className="inline-flex items-center space-x-2 text-gray-300 hover:text-accent transition-colors font-open-sans"
            >
              <Facebook className="h-5 w-5" />
              <span>Follow us on Facebook</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h2 className="text-lg font-poppins font-semibold text-accent">Quick Links</h2>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                Home
              </Link>
              <Link to="/about" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                About Us
              </Link>
              <Link to="/services" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                Our Services
              </Link>
              <Link to="/maintenance" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                Maintenance Services
              </Link>
              <Link to="/portfolio" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                Portfolio
              </Link>
              <Link to="/blog" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                Blog
              </Link>
              <Link to="/faq" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                FAQs
              </Link>
              <Link to="/contact" className="block text-gray-300 hover:text-accent transition-colors font-open-sans">
                Contact
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h2 className="text-lg font-poppins font-semibold text-accent">Our Services</h2>
            <ul className="space-y-2 text-gray-300 font-open-sans">
              {footerServices.map((service) => (
                <li key={service.slug}>
                  <Link to={service.slug === "precast-construction" ? "/services/precast-construction" : `/services#${service.slug}`} className="hover:text-accent transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h2 className="text-lg font-poppins font-semibold text-accent">Contact Info</h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 font-open-sans">
                  5 Woodford Pl, Hayfields, Pietermaritzburg KZN, South Africa
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="tel:+27634127228" className="text-gray-300 hover:text-accent transition-colors font-open-sans">
                  +27 63 412 7228
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="mailto:projects@lumtechsolutions.co.za" className="text-gray-300 hover:text-accent transition-colors font-open-sans break-all">
                  projects@lumtechsolutions.co.za
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-gray-300 font-open-sans">
                  Mon - Fri: 8:00 AM - 5:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p className="text-gray-300 font-open-sans text-sm">
              © {currentYear} Lum Tech Building Solutions. All rights reserved.
            </p>
            <div className="flex items-center gap-3 text-sm">
              <Link to="/privacy-policy" className="text-gray-300 hover:text-accent transition-colors font-open-sans">
                Privacy Policy
              </Link>
              <span className="text-gray-500">|</span>
              <Link to="/terms-of-service" className="text-gray-300 hover:text-accent transition-colors font-open-sans">
                Terms of Service
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <picture>
              <source srcSet={cidbLogoWebp} type="image/webp" />
              <img
                src={cidbLogoPng}
                alt="CIDB - Construction Industry Development Board Registered"
                width={100}
                height={50}
                loading="lazy"
                className="h-[42px] w-auto rounded"
              />
            </picture>
            <span className="text-gray-300 text-sm">•</span>
            <picture>
              <source srcSet={nhbrcLogoWebp} type="image/webp" />
              <img
                src={nhbrcLogoPng}
                alt="NHBRC - National Home Builders Registration Council Registered"
                width={100}
                height={50}
                loading="lazy"
                className="h-[42px] w-auto rounded"
              />
            </picture>
            <span className="text-gray-300 text-sm">•</span>
            <span className="text-gray-300 font-open-sans text-sm">Quality Guaranteed</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
