import { motion } from 'framer-motion';
import { Heart, MapPin, Award, Users, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Leidenschaft',
      description: 'Jedes Gericht wird mit Liebe und Hingabe zur kulinarischen Exzellenz zubereitet'
    },
    {
      icon: Award,
      title: 'Qualität',
      description: 'Nur die besten, lokal bezogenen Zutaten finden ihren Weg in unsere Meal-Boxen'
    },
    {
      icon: Users,
      title: 'Gemeinschaft',
      description: 'Verbindungen durch Essen schaffen und Menschen zusammenbringen'
    },
    {
      icon: MapPin,
      title: 'Lokal',
      description: 'Stolz in Berlin ansässig, wir unterstützen lokale Bauern und Lieferanten'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-accent-light/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="relative">
                <div className="w-full aspect-[4/5] bg-gradient-luxury rounded-3xl p-1 shadow-luxury">
                  <div className="w-full h-full bg-secondary rounded-[1.4rem] flex items-center justify-center overflow-hidden">
                    <img 
                      src="/food.png"
                      alt="Miriam, Gründerin & Küchenchefin"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
                <motion.div 
                  className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
                <Heart className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Unsere Geschichte</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-serif font-bold text-gradient-luxury mb-6">
                Miriam kennenlernen
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Aus einer Leidenschaft für außergewöhnliche kulinarische Erlebnisse geboren, 
                repräsentiert Petit Plaisir den Höhepunkt meiner lebenslangen Reise durch die Welt der Gastronomie.
              </p>
              
              <p className="text-lg leading-relaxed mb-8 text-foreground/80">
                Nach Jahren in mit Michelin-Sternen ausgezeichneten Restaurants in ganz Europa 
                zog es mich zur intimen Kunst, personalisierte kulinarische Erlebnisse zu kreieren. 
                Berlin, mit seiner lebendigen Food-Szene und kreativen Energie, wurde der perfekte 
                Ort für diese Vision.
              </p>
              
              <p className="text-lg leading-relaxed mb-8 text-foreground/80">
                Jede Meal-Box erzählt eine Geschichte – von sorgfältig ausgewählten Zutaten, 
                über über Jahre perfektionierte Techniken, bis hin zu der Liebe und Aufmerksamkeit, 
                die in jedes einzelne Gericht einfließt. Dies ist mehr als Catering; es ist 
                kulinarische Kunst, die direkt zu Ihnen nach Hause geliefert wird.
              </p>
              
              <div className="bg-accent-light/20 rounded-2xl p-6 border border-primary/10">
                <Quote className="w-8 h-8 text-primary mb-4" />
                <p className="text-lg italic text-primary font-medium mb-4">
                  "Essen ist nicht nur Nahrung; es ist eine Feier der wertvollsten Momente des Lebens."
                </p>
                <p className="text-sm text-muted-foreground">
                  — Miriam, Gründerin & Culinary Director
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent-light/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Card className="p-8 border-border/20 hover:shadow-elegant transition-luxury bg-background/50">
                <CardContent className="pt-0">
                  <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">5+ Jahre</div>
                  <p className="text-muted-foreground">
                    Kulinarische Exzellenz in Berlins Premium-Catering-Szene
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <Card className="p-8 border-border/20 hover:shadow-elegant transition-luxury bg-background/50">
                <CardContent className="pt-0">
                  <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <p className="text-muted-foreground">
                    Erfolgreiche Events und zufriedene Kunden in ganz Berlin
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <Card className="p-8 border-border/20 hover:shadow-elegant transition-luxury bg-background/50">
                <CardContent className="pt-0">
                  <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <p className="text-muted-foreground">
                    Mit Liebe und Aufmerksamkeit für jedes Detail handgefertigt
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif font-bold text-gradient-luxury mb-6">
              Unsere Geschichte
            </h2>
            <p className="text-lg text-muted-foreground">
              Von einer kleinen Berliner Küche zu Luxus-Meal-Boxen in der ganzen Stadt
            </p>
          </motion.div>

          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h3 className="text-2xl font-semibold mb-4">Der Anfang</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Alles begann 2020, als Miriam während der Pandemie besondere Mahlzeiten 
                für Freunde und Familie kreierte. Was als Mittel begann, um über Essen 
                verbunden zu bleiben, wuchs schnell zu einem Unternehmen heran – gegründet 
                auf der Überzeugung, dass außergewöhnliches Essen die Kraft hat, bleibende Erinnerungen zu schaffen.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <h3 className="text-2xl font-semibold mb-4">Die Vision</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Heute bedient Petit Plaisir Kunden in ganz Berlin, von intimen Dinner-Partys bis zu 
                Corporate-Lunches. Jede Meal-Box wird sorgfältig zusammengestellt, spiegelt die 
                Jahreszeit wider, zeigt lokale Zutaten und liefert ein unvergessliches kulinarisches Erlebnis.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-accent-light/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">
              Unsere Werte
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Die Prinzipien, die alles bei Petit Plaisir leiten
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 border-border/20 hover:shadow-elegant transition-luxury">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold text-gradient-luxury mb-8">
              Auszeichnungen & Anerkennung
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-2xl font-bold text-primary mb-2">2023</div>
                <h3 className="font-semibold mb-2">Berlin Food Excellence Award</h3>
                <p className="text-sm text-muted-foreground">Hervorragender Catering-Service</p>
              </div>
              <div className="p-6">
                <div className="text-2xl font-bold text-primary mb-2">2022</div>
                <h3 className="font-semibold mb-2">Anerkennung lokaler Unternehmen</h3>
                <p className="text-sm text-muted-foreground">Auszeichnung für nachhaltige Praktiken</p>
              </div>
              <div className="p-6">
                <div className="text-2xl font-bold text-primary mb-2">2021</div>
                <h3 className="font-semibold mb-2">Startup des Jahres</h3>
                <p className="text-sm text-muted-foreground">Berlin Culinary Awards</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
