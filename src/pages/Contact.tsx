import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    guests: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formular abgeschickt:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Standort',
      details: ['Berlin, Deutschland', 'Lieferung in alle Bezirke'],
      animated: true
    },
    {
      icon: Mail,
      title: 'E-Mail',
      details: ['hello@petitplaisir.de', 'Für Anfragen & Buchungen'],
      animated: false
    },
    {
      icon: Phone,
      title: 'Telefon',
      details: ['+49 30 123 456 789', 'Mo-Fr, 9-18 Uhr'],
      animated: false
    },
    {
      icon: Clock,
      title: 'Lieferung',
      details: ['Am selben Tag verfügbar', '24 Stunden vorher bestellen'],
      animated: false
    }
  ];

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
              Kontakt aufnehmen
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bereit für ein unvergessliches kulinarisches Erlebnis? 
              Lassen Sie uns Ihre Vision besprechen und mit Petit Plaisir zum Leben erwecken.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kontaktformular & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Kontaktformular */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <Card className="border-border/20 shadow-elegant">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-gradient-luxury">
                    Planen Sie Ihre Veranstaltung
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Erzählen Sie uns von Ihrer Veranstaltung, und wir erstellen das perfekte Menü für Sie.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Vollständiger Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">E-Mail-Adresse *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Telefonnummer</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="eventDate">Veranstaltungsdatum</Label>
                        <Input
                          id="eventDate"
                          name="eventDate"
                          type="date"
                          value={formData.eventDate}
                          onChange={handleChange}
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="guests">Anzahl der Gäste</Label>
                      <Input
                        id="guests"
                        name="guests"
                        type="number"
                        value={formData.guests}
                        onChange={handleChange}
                        placeholder="z. B., 12"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Veranstaltungsdetails & Sonderwünsche</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Erzählen Sie uns von Ihrer Veranstaltung, Ernährungsanforderungen, bevorzugtem Küchenstil oder besonderen Wünschen..."
                        className="mt-2"
                      />
                    </div>

                    <Button 
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Nachricht senden
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Kontaktinformationen */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border/20 hover:shadow-elegant transition-luxury">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center flex-shrink-0 ${
                        info.animated ? 'animate-pulse' : ''
                      }`}>
                        <info.icon className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                        {info.details.map((detail, i) => (
                          <p key={i} className={`${
                            i === 0 ? 'text-foreground font-medium' : 'text-muted-foreground text-sm'
                          }`}>
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Schnelle Antwort Garantie */}
              <Card className="border-primary/20 bg-gradient-to-br from-accent-light/10 to-primary-light/5">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Schnelle Antwort</h3>
                  <p className="text-sm text-muted-foreground">
                    Wir beantworten alle Anfragen innerhalb von 4 Stunden an Werktagen. 
                    Bei dringenden Anfragen rufen Sie bitte direkt an.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
