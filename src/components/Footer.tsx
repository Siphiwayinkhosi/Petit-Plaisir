import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Startseite' },
    { path: '/meal-boxes', label: 'Meal Boxen' },
    { path: '/about', label: 'Über Miriam' },
    { path: '/gallery', label: 'Galerie' },
    { path: '/contact', label: 'Kontakt' },
  ];

  const services = [
    'Firmenevents',
    'Private Dinner',
    'Hochzeitscatering',
    'Besondere Anlässe',
    'Individuelle Menüs',
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-luxury rounded-full flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-black" /> {/* Matching navbar logo */}
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gradient-luxury">
                  Petit Plaisir
                </h3>
                <p className="text-xs text-muted-foreground">
                  Luxus Meal Boxen
                </p>
              </div>
            </div>
            <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
              Wir kreieren außergewöhnliche kulinarische Erlebnisse in Berlin. 
              Jede Meal Box erzählt eine Geschichte von Leidenschaft, Qualität und Liebe zum besonderen Essen.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-luxury"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-luxury"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-primary">Schnellzugriff</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-secondary-foreground/80 hover:text-primary transition-luxury"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-primary">Unsere Leistungen</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="text-secondary-foreground/80">
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-6 text-primary">Kontakt</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div>
                  <p className="text-secondary-foreground/80">
                    Berlin, Deutschland<br />
                    Verfügbar in der ganzen Stadt
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <p className="text-secondary-foreground/80">+49 (0) 30 123 456 789</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <p className="text-secondary-foreground/80">hello@petitplaisir.de</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-foreground/60 text-sm mb-4 md:mb-0">
              © {currentYear} Petit Plaisir. Alle Rechte vorbehalten. Mit Liebe gemacht in Berlin.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-luxury">
                Datenschutzerklärung
              </a>
              <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-luxury">
                Nutzungsbedingungen
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

