import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

import heroImage from '@/assets/hero-meal-box.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 bg-primary/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-primary/30"
        >
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-primary">Premium Kulinarische Erlebnisse</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight"
        >
          <span className="block">Petit Plaisir</span>
          <span className="block text-3xl md:text-4xl font-light text-primary-light mt-2">
            Luxus Meal Boxen, mit Liebe geliefert
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/80 mb-10 max-w-4xl mx-auto leading-relaxed"
        >
          Handgemachte Gourmet-Erlebnisse für besondere Anlässe und Firmenevents.
          Jede Box erzählt eine Geschichte kulinarischer Exzellenz, mit Leidenschaft in Berlin kreiert.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Button 
            size="lg"
            className="bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium text-lg px-10 py-4 h-auto"
            asChild
          >
            <Link to="/meal-boxes">
              Jetzt bestellen
            </Link>
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/10 backdrop-blur-sm transition-luxury font-medium text-lg px-10 py-4 h-auto bg-transparent"
            asChild
          >
            <Link to="/gallery">Speisekarte ansehen</Link>
          </Button>
        </motion.div>

      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 opacity-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 border-2 border-primary rounded-full"
        />
      </div>
      
      <div className="absolute bottom-1/4 right-10 opacity-20">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-2 border-primary-light rounded-full"
        />
      </div>
    </section>
  );
};

export default HeroSection;
