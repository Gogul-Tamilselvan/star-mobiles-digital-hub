import { Phone, MapPin, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Screen Repair',
    'Battery Replacement',
    'IC Repair',
    'Software Issues',
    'Laptop Service',
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4 group">
              <span className="font-display font-bold text-xl transition-all duration-500 group-hover:text-primary">
                Star <span className="text-gradient">Mobiles</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Your trusted partner for mobile sales, repairs, and electronics services. Quality service guaranteed.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-500 hover:scale-110">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-500 hover:scale-110">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-500 hover:scale-110">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-all duration-500 text-sm hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm group">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-500" />
                <a href="tel:+918098960098" className="text-muted-foreground hover:text-primary transition-colors duration-500">
                  +91 80989 60554
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm group">
                <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-500" />
                <a href="mailto:starmobilesvadaseri@gmail.com" className="text-muted-foreground hover:text-primary transition-colors duration-500 break-all">
                  starmobilesvadaseri@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm group">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-500" />
                <span className="text-muted-foreground">
                  1st floor, Indian Bank<br />
                  Main Bus Stand, Vadaseri South<br />
                  Tamil Nadu 614905
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Star Mobiles. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Open: Mon-Sat 10 AM - 9 PM | Sun 11 AM - 6 PM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
