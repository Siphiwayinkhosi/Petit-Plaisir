import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, ChefHat, Sparkles, ShoppingCart, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Link } from 'react-router-dom';
import HeroSection from '@/components/HeroSection';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';
import dish1 from '@/assets/dish-1.jpg';
import dish2 from '@/assets/dish-2.jpg';
import dish3 from '@/assets/dish-3.jpg';
import dish4 from '@/assets/dish-4.jpg';

const Home = () => {
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({
    small: 1,
    medium: 1,
    large: 1,
    premium: 1
  });

  const featuredMealBoxes = [
    { id: 'small', name: 'Petit Box', subtitle: 'Intimes Dinner', servings: '2-4 Personen', price: 25, originalPrice: 35, image: dish1, description: 'Perfekt für romantische Abendessen mit handwerklichen Köstlichkeiten', rating: 4.8, badges: ['Neu'] },
    { id: 'medium', name: 'Plaisir Box', subtitle: 'Familienfeier', servings: '4-8 Personen', price: 45, originalPrice: 60, image: dish2, description: 'Ideal für Familienfeiern mit Gourmet-Auswahl', rating: 4.9, badges: ['Beliebt'] },
    { id: 'large', name: 'Grande Box', subtitle: 'Luxuserlebnis', servings: '8-15 Personen', price: 65, originalPrice: 85, image: dish3, description: 'Ultimatives Luxuserlebnis für besondere Anlässe', rating: 5.0, badges: ['Premium'] },
    { id: 'premium', name: 'Signature Box', subtitle: 'Auswahl des Chefkochs', servings: '6-12 Personen', price: 85, originalPrice: 120, image: dish4, description: 'Von unserem Chef mit den besten Zutaten zusammengestellt', rating: 5.0, badges: ['Chef Special'] }
  ];

  const benefits = [
    { icon: ChefHat, title: 'Frische Zutaten', description: 'Lokal bezogene, biologische Zutaten, täglich frisch von Berlins besten Lieferanten' },
    { icon: Star, title: 'Gesunde Mahlzeiten', description: 'Nährstoffreiche Gourmet-Gerichte, kreiert von Michelin-Sterne-Köchen' },
    { icon: Users, title: 'Schnelle Lieferung', description: 'Lieferung am selben Tag in ganz Berlin, damit Ihre Mahlzeiten frisch und pünktlich ankommen' }
  ];

  const testimonials = [
    { name: 'Sarah M.', role: 'Eventkoordinatorin', content: 'Petit Plaisir hat unser Firmenlunch transformiert. Die Präsentation war atemberaubend und jedes Gericht ein Meisterwerk.', rating: 5 },
    { name: 'Thomas K.', role: 'Hochzeitsplaner', content: 'Miriams Liebe zum Detail ist unglaublich. Unsere Kunden waren von den luxuriösen Meal Boxes begeistert.', rating: 5 }
  ];

  const faqs = [
    { question: "Wie weit im Voraus sollte ich bestellen?", answer: "Wir empfehlen, mindestens 24 Stunden im Voraus zu bestellen. Für besondere Anlässe oder große Bestellungen sorgen 3-7 Tage Vorlaufzeit für die beste Auswahl und Anpassung." },
    { question: "Können Sie auf spezielle Ernährungsbedürfnisse eingehen?", answer: "Absolut! Wir können unsere Meal Boxes für Vegetarier, Veganer, Glutenfreie und andere Ernährungsanforderungen anpassen. Teilen Sie uns einfach Ihre Wünsche bei der Bestellung mit." },
    { question: "Welches Liefergebiet decken Sie ab?", answer: "Wir liefern in ganz Berlin und ausgewählte umliegende Gebiete. Kontaktieren Sie uns, um die Lieferung an Ihrem Standort zu bestätigen." },
    { question: "Kann ich meine Meal Box individuell gestalten?", answer: "Ja! Wir bieten detaillierte Menüs und können maßgeschneiderte Auswahlen für größere Veranstaltungen arrangieren. Jede Box kann vollständig nach Ihren Wünschen angepasst werden." },
    { question: "Was ist in jeder Meal Box enthalten?", answer: "Jede Box enthält hochwertige zubereitete Gerichte, elegante Verpackung, Besteck, Servietten und detaillierte Servieranweisungen. Premium-Boxen enthalten zudem passende Weinempfehlungen." },
    { question: "Bieten Sie Catering für Unternehmen an?", answer: "Ja! Wir spezialisieren uns auf Firmenevents und können Großbestellungen, individuelle Menüs und professionelle Präsentationen für Meetings und Veranstaltungen liefern." }
  ];

  const handleAddToCart = (box: typeof featuredMealBoxes[0]) => {
    const quantity = quantities[box.id];
    addItem({ id: box.id, name: box.name, price: box.price, image: box.image, quantity });
  };

  const handleQuantityChange = (boxId: string, quantity: number) => {
    setQuantities(prev => ({ ...prev, [boxId]: quantity }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Meal Boxes */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gradient-luxury mb-4">Ausgewählte Meal Boxen</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Entdecken Sie unsere beliebtesten Auswahlen, perfekt für jeden Anlass</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredMealBoxes.map((box, index) => (
              <motion.div key={box.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="group">
                <Card className="overflow-hidden hover:shadow-luxury transition-luxury h-full relative">
                  {/* Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    {box.badges.map((badge, i) => (
                      <div key={i} className={`text-xs px-2 py-1 rounded-full text-secondary font-medium ${badge === 'Beliebt' ? 'bg-gradient-luxury' : badge === 'Premium' ? 'bg-purple-500' : badge === 'Chef Special' ? 'bg-red-500' : 'bg-blue-500'}`}>
                        {badge}
                      </div>
                    ))}
                  </div>

                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={box.image} alt={box.name} className="w-full h-full object-cover group-hover:scale-105 transition-luxury" />
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(box.rating) ? 'text-primary fill-current' : 'text-muted-foreground'}`} />
                      ))}
                      <span className="text-sm text-muted-foreground ml-1">{box.rating}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-gradient-luxury mb-1">{box.name}</h3>
                    <p className="text-sm text-primary font-medium mb-2">{box.subtitle}</p>
                    <div className="flex items-center space-x-2 mb-3">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{box.servings}</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{box.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground line-through">€{box.originalPrice}</span>
                          <span className="text-2xl font-bold text-primary">€{box.price}</span>
                        </div>
                        <div className="text-xs text-green-600 font-medium">Spare €{box.originalPrice - box.price}</div>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium">Anzahl:</span>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(box.id, Math.max(1, quantities[box.id]-1))}><Minus className="w-4 h-4" /></Button>
                        <span className="w-8 text-center">{quantities[box.id]}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(box.id, quantities[box.id]+1)}><Plus className="w-4 h-4" /></Button>
                      </div>
                    </div>

                    <Button className="w-full bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium group" onClick={() => handleAddToCart(box)}>
                      <ShoppingCart className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      In den Warenkorb - €{(box.price * quantities[box.id]).toFixed(2)}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 transition-luxury font-medium text-lg px-8" asChild>
              <Link to="/meal-boxes">Alle Meal Boxen anzeigen <ArrowRight className="w-5 h-5 ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gradient-luxury mb-4">Warum Petit Plaisir wählen?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Erleben Sie die perfekte Kombination aus Luxus, Geschmack und Komfort mit unseren handwerklichen Meal Boxes</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div key={index} initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:index*0.1 }}>
                <Card className="text-center p-8 border-border/20 hover:shadow-elegant transition-luxury group">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-luxury">
                      <benefit.icon className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gradient-luxury mb-4">Das sagen unsere Kunden</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Erfahren Sie, was diejenigen sagen, die die Magie von Petit Plaisir erlebt haben</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial,index)=>(
              <motion.div key={index} initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6, delay:index*0.1}}>
                <Card className="p-8 border-border/20 hover:shadow-elegant transition-luxury">
                  <CardContent>
                    <div className="flex mb-4">{[...Array(testimonial.rating)].map((_,i)=><Star key={i} className="w-5 h-5 fill-primary text-primary"/>)}</div>
                    <p className="text-lg mb-6 italic">"{testimonial.content}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="py-20 bg-accent-light/10">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}}>
            <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Bereit zu genießen?</span>
            </div>
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Starten Sie Ihr Abonnement noch heute</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Treten Sie unserem exklusiven Abonnement bei und genießen Sie wöchentliche Lieferungen handgefertigter Luxus-Meal-Boxes. Sparen Sie 15% bei jeder Bestellung und verpassen Sie nie unsere saisonalen Spezialitäten.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium text-lg px-8" asChild>
                <Link to="/meal-boxes">Jetzt abonnieren <ArrowRight className="w-5 h-5 ml-2" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 transition-luxury font-medium text-lg px-8" asChild>
                <Link to="/contact">Mehr erfahren</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gradient-luxury mb-4">Häufig gestellte Fragen</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Alles, was Sie über unseren luxuriösen Meal Box-Service wissen müssen</p>
          </motion.div>

          <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6, delay:0.2}}>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq,index)=>(
                <AccordionItem key={index} value={`item-${index}`} className="border border-border/20 rounded-lg px-6 hover:shadow-elegant transition-luxury">
                  <AccordionTrigger className="text-left font-semibold text-lg py-6 hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
