import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

import dish5 from '@/assets/dish-5.jpg';
import dish6 from '@/assets/dish-6.jpg';
import dish3 from '@/assets/dish-3.jpg';
import dish4 from '@/assets/dish-4.jpg';
import dish7 from '@/assets/dish-7.jpg';
import dish8 from '@/assets/dish-8.jpg';
import dish9 from '@/assets/dish-9.jpg';
import dish10 from '@/assets/dish-10.jpg';
import dish12 from '@/assets/dish-12.jpg';
import dish13 from '@/assets/dish-13.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is touch-enabled (mobile/tablet)
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => {
      window.removeEventListener('resize', checkIsMobile);
    };
  }, []);

  const galleryImages = [
    { src: dish5, title: 'Artisanale Getreideschale', category: 'Gesunde Optionen' },
    { src: dish6, title: 'Gourmet Porridge', category: 'Frühstück & Brunch' },
    { src: dish3, title: 'Mediterraner Salat', category: 'Frisch & Leicht' },
    { src: dish4, title: 'Luxus-Cupcakes', category: 'Desserts' },
    { src: dish7, title: 'Saisonales Risotto', category: 'Hauptgerichte' },
    { src: dish8, title: 'Trüffel-Pasta', category: 'Premium Auswahl' },
    { src: dish9, title: 'Gegrilltes Gemüse', category: 'Vegetarisch' },
    { src: dish10, title: 'Schokoladentörtchen', category: 'Desserts' },
    { src: dish12, title: 'Meeresfrüchte-Platte', category: 'Signature Gerichte' },
    { src: dish13, title: 'Hausgemachte Suppen', category: 'Comfort Food' }
  ];

  const categories = ['Alle', 'Hauptgerichte', 'Desserts', 'Gesunde Optionen', 'Premium Auswahl'];
  const [activeCategory, setActiveCategory] = useState('Alle');

  const filteredImages = activeCategory === 'Alle' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const handleImageClick = (imageSrc: string) => {
    // Only show lightbox on non-mobile devices
    if (!isMobile) {
      setSelectedImage(imageSrc);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-accent-light/20 to-primary-light/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-serif font-bold text-gradient-luxury mb-6">
              Kulinarische Galerie
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Entdecken Sie unsere Sammlung handgefertigter Gerichte, jedes mit Leidenschaft zubereitet 
              und elegant präsentiert, so wie es Petit Plaisir definiert.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kategorie Filter */}
      <section className="py-8 border-b border-border/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                className={`transition-luxury ${
                  activeCategory === category 
                    ? 'bg-gradient-luxury text-secondary' 
                    : 'border-primary/20 hover:bg-primary/5'
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={`${image.title}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => handleImageClick(image.src)}
              >
                <div className="relative aspect-square overflow-hidden rounded-xl border border-border/20 hover:shadow-luxury transition-luxury">
                  <img 
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-luxury"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-luxury" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-luxury">
                    <h3 className="font-semibold mb-1">{image.title}</h3>
                    <p className="text-xs text-white/80">{image.category}</p>
                  </div>
                  {/* Hide zoom icon on mobile */}
                  {!isMobile && (
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-luxury">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <ZoomIn className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal - Only show on non-mobile devices */}
      {selectedImage && !isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedImage}
              alt="Ausgewähltes Gericht"
              className="w-full h-full object-contain rounded-lg"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </Button>
          </motion.div>
        </motion.div>
      )}

      {/* Call to Action */}
      <section className="py-20 bg-accent-light/10">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">
              Bringen Sie diese Geschmacksrichtungen zu Ihrer Veranstaltung
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Jedes Gericht in unserer Galerie kann Teil Ihres individuellen Meal-Box-Menüs sein. 
              Lassen Sie uns ein kulinarisches Erlebnis kreieren, das Ihrer Vision entspricht.
            </p>
            <Button 
              size="lg"
              className="bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium"
            >  <Link to="/contact">
              Menü planen
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;