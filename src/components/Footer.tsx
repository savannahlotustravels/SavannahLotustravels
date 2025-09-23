import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Safari Packages", href: "#packages" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" }
  ];

  const safariDestinations = [
    "Serengeti National Park",
    "Ngorongoro Crater", 
    "Masai Mara Reserve",
    "Bwindi Forest Uganda",
    "Mount Kilimanjaro",
    "Zanzibar Island"
  ];

  const services = [
    "Wildlife Safaris",
    "Cultural Tours",
    "Gorilla Trekking",
    "Photography Tours",
    "Luxury Camping",
    "Custom Packages"
  ];

  return (
    <footer className="bg-luxury text-luxury-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-luxury-foreground/20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-luxury-foreground/80 mb-6">
              Subscribe to our newsletter for the latest safari news, travel tips, and exclusive offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email"
                className="flex-1 bg-luxury-foreground/10 border-luxury-foreground/20 text-luxury-foreground placeholder:text-luxury-foreground/60"
              />
              <Button className="gradient-safari text-primary-foreground">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img 
                src="/logo-savannah-lotus.jpeg" 
                alt="Savannah Lotus" 
                className="h-10 w-auto"
              />
              <span className="text-xl font-bold">Savannah Lotus</span>
            </div>
            <p className="text-luxury-foreground/80 leading-relaxed">
              Connecting Southeast Asian travelers with authentic African safari experiences 
              through expert-curated adventures across Tanzania, Kenya, Uganda and beyond.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4" />
                <span>+65 9123 4567</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4" />
                <span>info@savannahlotus.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4" />
                <span>Marina Bay, Singapore</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-luxury-foreground/80 hover:text-accent transition-safari"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Safari Destinations */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Destinations</h4>
            <ul className="space-y-3">
              {safariDestinations.map((destination, index) => (
                <li key={index}>
                  <span className="text-luxury-foreground/80 text-sm">
                    {destination}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-luxury-foreground/80 text-sm">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-luxury-foreground/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-luxury-foreground/60">
              © 2024 Savannah Lotus. All rights reserved. | Privacy Policy | Terms of Service
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-luxury-foreground/60 hover:text-accent transition-safari">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-luxury-foreground/60 hover:text-accent transition-safari">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-luxury-foreground/60 hover:text-accent transition-safari">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-luxury-foreground/60 hover:text-accent transition-safari">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;