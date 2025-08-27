import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Users, Star, Check, Heart, Clock, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import QuantitySelector from '@/components/QuantitySelector';
import { useCart } from '@/contexts/CartContext';
import dish7 from '@/assets/dish-7.jpg';
import dish8 from '@/assets/dish-8.jpg';
import dish9 from '@/assets/dish-9.jpg';
import dish10 from '@/assets/dish-10.jpg';
import dish11 from '@/assets/dish-11.jpg';
import dish12 from '@/assets/dish-12.jpg';
import dish13 from '@/assets/dish-13.jpg';
import dish14 from '@/assets/dish-14.jpg';
import dish15 from '@/assets/dish-15.jpg';
import dish16 from '@/assets/dish-16.jpg';
import dish17 from '@/assets/dish-17.jpg';
import dish22 from '@/assets/dish-22.jpg';


const MealBoxes = () => {
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({
    petit: 1,
    plaisir: 1,
    grande: 1,
    signature: 1,
    vegetarian: 1,
    seafood: 1,
    brunch: 1,
    dessert: 1,
    corporate: 1,
    celebration: 1,
    healthy: 1,
    international: 1
  });

  const mealBoxes = [
    {
      id: 'petit',
      name: 'Petit Box',
      subtitle: 'Intimes Speisen',
      size: 'Klein',
      servings: '2-4 Personen',
      price: 25,
      originalPrice: 35,
      image: dish7,
      description: 'Perfekt für romantische Abendessen und intime Zusammenkünfte mit handwerklichen Köstlichkeiten.',
      features: [
        '3 Handwerkliche Gerichte',
        'Premium-Zutaten',
        'Elegante Präsentation',
        'Besteck inklusive',
        'Rezeptkarten enthalten'
      ],
      popular: false,
      rating: 4.8,
      prepTime: '15 Min',
      badges: ['Neu']
    },
    {
      id: 'plaisir',
      name: 'Plaisir Box',
      subtitle: 'Familienfest',
      size: 'Mittel',
      servings: '4-8 Personen',
      price: 45,
      originalPrice: 60,
      image: dish8,
      description: 'Ideal für Familienfeiern und Firmenveranstaltungen mit Gourmet-Auswahl.',
      features: [
        '5 Gourmet-Gerichte',
        'Saisonale Spezialitäten',
        'Professionelle Verpackung',
        'Individuelle Diätoptionen',
        'Aufbauanleitung',
        'Weinbegleitungsführer'
      ],
      popular: true,
      rating: 4.9,
      prepTime: '20 Min',
      badges: ['Am Beliebtesten', 'Bester Wert']
    },
    {
      id: 'grande',
      name: 'Grande Box',
      subtitle: 'Luxus-Erlebnis',
      size: 'Groß',
      servings: '8-15 Personen',
      price: 65,
      originalPrice: 85,
      image: dish9,
      description: 'Ultimatives Luxus-Erlebnis für besondere Veranstaltungen und große Feiern.',
      features: [
        '8 Signature-Gerichte',
        'Premium-Weinbegleitung',
        'White-Glove-Lieferung',
        'Persönliche Koch-Beratung',
        'Individuelle Menü-Erstellung',
        'Event-Koordination',
        'Fine-Dining-Erlebnis',
        '24/7 Support'
      ],
      popular: false,
      rating: 5.0,
      prepTime: '30 Min',
      badges: ['Premium', 'Chef-Spezial']
    },
    {
      id: 'signature',
      name: 'Signature Box',
      subtitle: 'Spezialität des Küchenchefs',
      size: 'Premium',
      servings: '6-12 Personen',
      price: 85,
      originalPrice: 120,
      image: dish10,
      description: 'Von unserem Küchenchef mit den feinsten saisonalen Zutaten und passenden Weinen zusammengestellt.',
      features: [
        '6 Signature-Gerichte des Küchenchefs',
        'Saisonale Weinauswahl',
        'Handgeschriebene Menükarten',
        'Hochwertige Verpackung',
        'Exklusive Rezepte',
        'Beratungsgespräch mit dem Küchenchef'
      ],
      popular: false,
      rating: 5.0,
      prepTime: '25 min',
      badges: ['Chef-Spezial', 'Limitiert']
    },
    {
   id: 'vegetarian',
name: 'Garden Box',
subtitle: 'Pflanzliche Gourmet-Küche',
size: 'Medium',
servings: '4-6 Personen',
price: 40,
originalPrice: 55,
image: dish11,
description: 'Raffinierte vegetarische Küche mit saisonalem Gemüse und pflanzlichen Proteinen.',
features: [
  '5 Vegetarische Gerichte',
  'Bio-Gemüse',
  'Pflanzliche Proteine',
  'Saisonale Spezialitäten',
  'Nährwertangaben',
  'Vegane Optionen verfügbar'
],
      popular: false,
      rating: 4.7,
      prepTime: '18 min',
      badges: ['Vegetarian', 'Organic']
    },
    {
    id: 'seafood',
name: 'Ocean Box',
subtitle: 'Frisch aus dem Meer',
size: 'Medium',
servings: '4-6 Personen',
price: 55,
originalPrice: 75,
image: dish12,
description: 'Hochwertige Meeresfrüchte-Auswahl mit dem besten Fang und Küstenaromen.',
features: [
  '4 Fisch- und Meeresfrüchte-Spezialitäten',
  'Täglich frischer Fang',
  'Nachhaltige Herkunft',
  'Weinempfehlungen',
  'Zubereitungsanleitung',
  'Zitrus-Beilagen'
],
      popular: false,
      rating: 4.9,
      prepTime: '22 min',
      badges: ['Seafood', 'Sustainable']
    },
    {
   id: 'brunch',
name: 'Brunch Box',
subtitle: 'Wochenend-Genuss',
size: 'Small',
servings: '2-4 Personen',
price: 35,
originalPrice: 45,
image: dish13,
description: 'Ein luxuriöses Brunch-Erlebnis mit handwerklich hergestelltem Gebäck und Gourmet-Frühstücksartikeln.',
features: [
  '4 Brunch-Spezialitäten',
  'Frisches Gebäck',
  'Handwerklicher Kaffee',
  'Saisonale Früchte',
  'Hausgemachte Konfitüren',
  'Wochenendlieferung'
],
      popular: false,
      rating: 4.6,
      prepTime: '12 min',
      badges: ['Brunch', 'Weekend']
    },
    {
     id: 'dessert',
name: 'Sweet Box',
subtitle: 'Dessert-Kollektion',
size: 'Small',
servings: '4-8 Personen',
price: 30,
originalPrice: 40,
image: dish14,
description: 'Eine exquisite Dessert-Kollektion mit handgefertigten Süßspeisen und handwerklicher Schokolade.',
features: [
  '6 Dessert-Variationen',
  'Handgefertigte Pralinen',
  'Saisonale Süßspeisen',
  'Elegante Präsentation',
  'Geschenkverpackung optional',
  'Persönliche Nachrichten'
],
      popular: false,
      rating: 4.8,
      prepTime: '10 min',
      badges: ['Dessert', 'Gift']
    },
    {
    id: 'corporate',
name: 'Business Box',
subtitle: 'Catering für Unternehmen',
size: 'Large',
servings: '10-20 Personen',
price: 95,
originalPrice: 130,
image: dish15,
description: 'Professionelle Catering-Lösung für Geschäftstreffen und Firmenveranstaltungen.',
features: [
  '10 geschäftsfreundliche Gerichte',
  'Individuelle Verpackung',
  'Angaben zu Ernährungsbedürfnissen',
  'Aufbauservice',
  'Professionelle Präsentation',
  'Mengenrabatte',
  'Rechnungsoptionen',
  'Lieferung am selben Tag'
],
    popular: false,
rating: 4.9,
prepTime: '35 Min',
badges: ['Für Unternehmen', 'Großbestellung']
},
{
id: 'celebration',
name: 'Celebration Box',
subtitle: 'Für besondere Anlässe',
size: 'Large',
servings: '8-12 Personen',
price: 75,
originalPrice: 100,
image: dish16,
description: 'Festliche Essensbox, perfekt für Geburtstage, Jubiläen und besondere Feiern.',
features: [
'7 festliche Gerichte',
'Festliche Präsentation',
'Kuchen oder Dessert enthalten',
'Dekorative Verpackung',
'Karte für besondere Anlässe',
'Ansprechend angerichtet',
'Individuelle Feiern'
],
      popular: false,
      rating: 4.9,
      prepTime: '28 min',
      badges: ['Celebration', 'Festive']
    },
    {
      id: 'healthy',
      name: 'Wellness Box',
      subtitle: 'Gesunde Gourmet-Küche',
      size: 'Medium',
      servings: '3-5 Personen',
      price: 42,
      originalPrice: 58,
      image: dish17,
      description: 'Nahrhafte Gourmet-Mahlzeiten, speziell für gesundheitsbewusste Genießer konzipiert.',
      features: [
        '5 Gerichte mit Fokus auf Gesundheit',
        'Kalorienangaben',
        'Superfood-Zutaten',
        'Salzreduzierte Optionen',
        'Von Ernährungswissenschaftlern empfohlen',
        'Fitness-Speisepläne'
      ],
    popular: false,
rating: 4.7,
prepTime: '20 Min',
badges: ['Gesund', 'Kalorienarm']
},
{
id: 'international',
name: 'World Box',
subtitle: 'Globale Geschmacksrichtungen',
size: 'Medium',
servings: '4-6 Personen',
price: 48,
originalPrice: 65,
image: dish22,
description: 'Eine kulinarische Reise mit authentischen internationalen Gerichten und exotischen Geschmacksrichtungen.',
features: [
  '5 internationale Gerichte',
  'Authentische Rezepte',
  'Globale Zutaten',
  'Kulturelle Informationen',
  'Angaben zum Schärfegrad',
  'Monatliche Themen'
],
popular: false,
rating: 4.8,
prepTime: '25 Min',
badges: ['International', 'Exotisch']
    }
  ];

  const handleAddToCart = (box: typeof mealBoxes[0]) => {
    const quantity = quantities[box.id];
    addItem({
      id: box.id,
      name: box.name,
      price: box.price,
      image: box.image,
      quantity
    });
  };

  const handleQuantityChange = (boxId: string, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [boxId]: quantity
    }));
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Header */}
      <section className="py-16 bg-gradient-to-br from-accent-light/20 to-primary-light/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Award className="w-6 h-6 text-primary" />
              <span className="text-primary font-medium">Berlins #1 Luxus Meal Delivery</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-serif font-bold text-gradient-luxury mb-6">
              Handwerkliche Meal Boxen
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Kuratiert von Michelin-Sterneköchen, frisch vor Ihre Haustür geliefert. 
              Erleben Sie Berlins feinste Kochkunst bequem von zu Hause aus.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Lieferung am selben Tag</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-primary fill-current" />
                <span>4,9/5 Bewertung</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4" />
                <span>Preisgekrönt</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Meal Boxes Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mealBoxes.map((box, index) => (
              <motion.div
                key={box.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className={`relative overflow-hidden hover:shadow-luxury transition-luxury h-full flex flex-col ${
                  box.popular ? 'ring-2 ring-primary/30' : ''
                }`}>
                  {/* Badges */}
                  <div className="absolute top-4 right-4 z-10 space-y-2">
                    {box.badges.map((badge, i) => (
                      <Badge 
                        key={i}
                        className={`block text-center text-xs px-2 py-1 ${
                          badge === 'Am Beliebtesten' || badge === 'Most Popular'
                            ? 'bg-gradient-luxury text-secondary' 
                            : badge === 'Bester Wert' || badge === 'Best Value'
                            ? 'bg-green-500 text-white'
                            : badge === 'Premium'
                            ? 'bg-purple-500 text-white'
                            : 'bg-blue-500 text-white'
                        }`}
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>

                  {/* Heart Icon */}
                  <div className="absolute top-4 left-4 z-10">
                    <Button variant="ghost" size="icon" className="bg-background/80 backdrop-blur-sm hover:bg-background">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={box.image}
                      alt={box.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-luxury"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent" />
                  </div>

                  <CardContent className="p-6 flex-1 flex flex-col">
                    {/* Header with rating and price */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1 pr-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(box.rating) 
                                    ? 'text-primary fill-current' 
                                    : 'text-muted-foreground'
                                }`}
                              />
                            ))}
                            <span className="text-sm text-muted-foreground ml-1">
                              {box.rating.toString().replace('.', ',')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {box.prepTime}
                          </span>
                        </div>
                        
                        <h3 className="text-xl font-serif font-bold text-gradient-luxury mb-1">
                          {box.name}
                        </h3>
                        
                        <p className="text-sm text-primary font-medium mb-2">{box.subtitle}</p>
                        
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{box.servings}</span>
                        </div>
                      </div>
                      
                      <div className="text-right flex-shrink-0">
                        <div className="flex flex-col items-end">
                          <span className="text-sm text-muted-foreground line-through">
                            €{box.originalPrice}
                          </span>
                          <span className="text-2xl font-bold text-primary">€{box.price}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">pro Box</div>
                        <div className="text-xs text-green-600 font-medium">
                          Sparen €{box.originalPrice - box.price}
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{box.description}</p>
                    
                    {/* Features Accordion */}
                    <div className="mb-6">
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="features" className="border-none">
                          <AccordionTrigger className="py-2 text-sm font-medium text-primary hover:no-underline">
                            Was ist enthalten? ({box.features.length} Artikel)
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-2 pt-2">
                              {box.features.map((feature, i) => (
                                <motion.div 
                                  key={i} 
                                  className="flex items-center space-x-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.1 * i }}
                                >
                                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                  <span className="text-sm">{feature}</span>
                                </motion.div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>

                    {/* Quantity Selector & Add to Cart */}
                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Menge:</span>
                        <QuantitySelector
                          quantity={quantities[box.id]}
                          onQuantityChange={(quantity) => handleQuantityChange(box.id, quantity)}
                          size="sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <Button 
                          className="w-full bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium group"
                          size="lg"
                          onClick={() => handleAddToCart(box)}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                          In den Warenkorb - €{(box.price * quantities[box.id]).toFixed(2)}
                        </Button>
                        
                        <p className="text-xs text-center text-muted-foreground">
                          Kostenlose Lieferung • 30-Tage-Garantie
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Warum Petit Plaisir wählen?
            </h2>
            <p className="text-lg text-muted-foreground">
              Erleben Sie den Unterschied authentischer Berliner Luxusküche
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8 text-primary" />,
                title: "Michelin-Sterne-Köche",
                description: "Jede Mahlzeit wird von preisgekrönten kulinarischen Meistern zubereitet"
              },
              {
                icon: <Clock className="w-8 h-8 text-primary" />,
                title: "Lieferung am selben Tag",
                description: "Frische Zutaten werden innerhalb von Stunden nach der Zubereitung geliefert"
              },
              {
                icon: <Star className="w-8 h-8 text-primary" />,
                title: "5-Sterne-Erlebnis",
                description: "Restaurant-Qualität im Komfort Ihres Zuhauses"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent-light/10">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
              Individuelle Bestellungen & Diätanforderungen
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Haben Sie spezielle Bedürfnisse? Unsere Köche können personalisierte Meal Boxen 
              erstellen, die auf Ihre Ernährungspräferenzen und Veranstaltungsanforderungen zugeschnitten sind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MealBoxes;