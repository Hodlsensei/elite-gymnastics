import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, Users, Star, Clock, ChevronRight, Quote } from "lucide-react";
import { Section, SectionTitle } from "@/components/SectionComponents";
import BookingModal from "@/components/BookingModal";
import heroImage from "@/assets/hero-gymnastics.jpg";

const highlights = [
  { icon: Trophy, title: "Award Winning", desc: "Multiple state and national championships" },
  { icon: Users, title: "Expert Coaches", desc: "Certified professionals with 10+ years experience" },
  { icon: Star, title: "All Levels", desc: "Programs for ages 3 and up, beginners to elite" },
  { icon: Clock, title: "Flexible Schedule", desc: "Morning, afternoon, and evening classes available" },
];

const testimonials = [
  { name: "Maria Santos", role: "Parent", quote: "My daughter has grown so much in confidence since joining Elite Gymnastics. The coaches are phenomenal!" },
  { name: "Lucas Oliveira", role: "Adult Student", quote: "I started at 30 and never imagined I'd learn so much. The adult program is fantastic and welcoming." },
  { name: "Ana Costa", role: "Parent", quote: "The competitive team has taken my son to a level we never thought possible. Truly elite coaching." },
];

const programs = [
  { title: "Kids Gymnastics", ages: "Ages 3-8", color: "from-blue-500 to-blue-700" },
  { title: "Teen Gymnastics", ages: "Ages 9-17", color: "from-purple-500 to-purple-700" },
  { title: "Adult Gymnastics", ages: "Ages 18+", color: "from-teal-500 to-teal-700" },
  { title: "Competitive Training", ages: "All Ages", color: "from-red-500 to-red-700" },
  { title: "Private Coaching", ages: "All Ages", color: "from-amber-500 to-amber-700" },
];

const Index = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  return (
    <>
      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Elite Gymnastics training" className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        <div className="relative container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold font-semibold text-sm rounded-full mb-6 border border-gold/30">
              São Paulo's Premier Gymnastics Center
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-black text-primary-foreground leading-tight mb-6">
              Unleash Your Potential at{" "}
              <span className="text-gradient-gold">Elite Gymnastics</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl">
              World-class training for all ages and skill levels. Build strength, confidence, and excellence with our expert coaching team.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setBookingOpen(true)}
                className="px-8 py-3.5 bg-gold text-primary font-bold rounded-md hover:bg-gold-light transition-colors shadow-gold text-sm"
              >
                Book a Free Trial
              </button>
              <Link
                to="/programs"
                className="px-8 py-3.5 border-2 border-primary-foreground/30 text-primary-foreground font-bold rounded-md hover:bg-primary-foreground/10 transition-colors text-sm"
              >
                View Programs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-navy transition-shadow"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl gradient-navy flex items-center justify-center">
                <item.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* About Preview */}
      <Section className="bg-muted">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Building <span className="text-gold">Champions</span> Since 2010
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Elite Gymnastics is São Paulo's leading gymnastics center, dedicated to developing athletes of all ages and abilities. Our state-of-the-art facility and certified coaching staff create an environment where excellence thrives.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              From toddler tumbles to competitive routines, we provide a safe, supportive, and challenging space for every gymnast to reach their full potential.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all">
              Learn More About Us <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden shadow-navy">
                <img src={heroImage} alt="Training" className="w-full h-40 object-cover" />
              </div>
              <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
                <div className="text-3xl font-heading font-black text-gold">15+</div>
                <div className="text-sm text-primary-foreground/70">Years of Excellence</div>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-gold text-primary rounded-xl p-6 text-center">
                <div className="text-3xl font-heading font-black">500+</div>
                <div className="text-sm">Active Students</div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-navy">
                <img src={heroImage} alt="Facility" className="w-full h-40 object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Programs Preview */}
      <Section>
        <SectionTitle subtitle="Expert-led programs designed for every age and skill level">Our Programs</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <Link
                to="/programs"
                className="block p-6 rounded-xl bg-primary text-primary-foreground hover:bg-navy-light transition-colors text-center group"
              >
                <h3 className="font-heading font-bold text-sm mb-1 group-hover:text-gold transition-colors">{prog.title}</h3>
                <p className="text-xs text-primary-foreground/60">{prog.ages}</p>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gold text-primary font-bold rounded-md hover:bg-gold-light transition-colors shadow-gold text-sm"
          >
            Explore All Programs <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="gradient-navy">
        <SectionTitle light subtitle="Hear from our gymnastics community">What Our Families Say</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-navy-light/50 backdrop-blur-sm rounded-xl p-6 border border-navy-light/30"
            >
              <Quote className="w-8 h-8 text-gold/40 mb-4" />
              <p className="text-primary-foreground/80 mb-6 text-sm leading-relaxed italic">"{t.quote}"</p>
              <div>
                <div className="font-heading font-bold text-primary-foreground text-sm">{t.name}</div>
                <div className="text-gold text-xs">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Banner */}
      <Section className="bg-gold">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary/70 mb-8 max-w-xl mx-auto">
            Join hundreds of families who trust Elite Gymnastics. Book your free trial class today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="px-8 py-3.5 bg-primary text-primary-foreground font-bold rounded-md hover:bg-navy-light transition-colors text-sm"
            >
              Book a Free Trial
            </button>
            <a
              href="tel:+5511987654321"
              className="px-8 py-3.5 border-2 border-primary text-primary font-bold rounded-md hover:bg-primary/10 transition-colors text-sm"
            >
              Call +55 11 98765-4321
            </a>
          </div>
        </div>
      </Section>

      {/* Newsletter */}
      <Section>
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-6">Subscribe to our newsletter for the latest news, events, and special offers.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-navy-light transition-colors text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Section>
    </>
  );
};

export default Index;
