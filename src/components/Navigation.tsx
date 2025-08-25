import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { itemCount, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Startseite' },
    { path: '/meal-boxes', label: 'Meal Boxen' },
    { path: '/about', label: 'Über uns' },
    { path: '/gallery', label: 'Galerie' },
    { path: '/contact', label: 'Kontakt' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-luxury ${
        isScrolled ? 'backdrop-blur-md bg-background/70 shadow-elegant' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 bg-gradient-luxury rounded-full flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h1 className={`text-2xl font-serif font-bold transition-colors ${
                isScrolled ? 'text-gold' : 'text-gradient-luxury'
              }`}>
                Petit Plaisir
              </h1>
              <p className={`text-xs transition-colors ${
                isScrolled ? 'text-gold/80' : 'text-muted-foreground'
              } -mt-1`}>
                Luxus Meal Boxen
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative text-sm font-medium transition-luxury ${
                  location.pathname === item.path
                    ? isScrolled ? 'text-gold' : 'text-primary'
                    : isScrolled ? 'text-gold/90' : 'text-white/90'
                } hover:text-gold`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute -bottom-2 left-0 right-0 h-0.5 ${
                      isScrolled ? 'bg-gold' : 'bg-gradient-luxury'
                    }`}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Cart & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              className={`relative hover:bg-accent transition-luxury ${
                isScrolled ? 'text-gold hover:text-gold/80' : 'hover:text-accent-foreground'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-2 -right-2 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ${
                    isScrolled 
                      ? 'bg-gold text-black' 
                      : 'bg-gradient-luxury text-secondary'
                  }`}
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </motion.span>
              )}
            </Button>
            
            <Button 
              variant="default"
              className={`font-medium transition-luxury ${
                isScrolled 
                  ? 'bg-gold text-black hover:bg-gold/90 hover:shadow-gold' 
                  : 'bg-gradient-luxury hover:shadow-luxury'
              }`}
              asChild
            >
              <Link to="/meal-boxes">Jetzt bestellen</Link>
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              className={`relative hover:bg-accent transition-luxury ${
                isScrolled ? 'text-gold hover:text-gold/80' : 'hover:text-accent-foreground'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-2 -right-2 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ${
                    isScrolled 
                      ? 'bg-gold text-black' 
                      : 'bg-gradient-luxury text-secondary'
                  }`}
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </motion.span>
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className={isScrolled ? 'text-gold' : ''}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-effect border-t border-border/10"
          >
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-base font-medium transition-luxury hover:text-gold ${
                    location.pathname === item.path
                      ? isScrolled ? 'text-gold' : 'text-primary'
                      : isScrolled ? 'text-gold/90' : 'text-foreground/80'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Button 
                variant="default"
                className={`w-full font-medium mt-4 transition-luxury ${
                  isScrolled 
                    ? 'bg-gold text-black hover:bg-gold/90 hover:shadow-gold' 
                    : 'bg-gradient-luxury hover:shadow-luxury'
                }`}
                asChild
              >
                <Link to="/meal-boxes" onClick={() => setIsOpen(false)}>
                  Jetzt bestellen
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;