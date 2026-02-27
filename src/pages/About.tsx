import { motion } from "framer-motion";
import { Section, SectionTitle } from "@/components/SectionComponents";
import { Target, Eye, Award, Shield } from "lucide-react";
import facilityImage from "@/assets/facility.jpg";
import teamImage from "@/assets/team-celebration.jpg";

const coaches = [
  { name: "Carlos Mendes", role: "Head Coach", experience: "15 years", specialty: "Artistic Gymnastics" },
  { name: "Fernanda Lima", role: "Youth Program Director", experience: "12 years", specialty: "Rhythmic Gymnastics" },
  { name: "Roberto Silva", role: "Competitive Team Coach", experience: "18 years", specialty: "Men's Artistic" },
  { name: "Camila Duarte", role: "Adult & Teen Coach", experience: "10 years", specialty: "Acrobatic Gymnastics" },
];

const achievements = [
  "12 State Championship titles",
  "3 National Championship medals",
  "FIG Certified Coaching Staff",
  "CBG (Brazilian Gymnastics Confederation) Partner",
  "500+ active students",
  "15+ years of excellence",
];

const About = () => (
  <>
    {/* Hero */}
    <section className="relative py-20 md:py-28 gradient-navy">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground mb-4">
            About <span className="text-gradient-gold">Elite Gymnastics</span>
          </h1>
          <p className="text-lg text-primary-foreground/70">Building strength, confidence, and champions since 2010.</p>
        </motion.div>
      </div>
    </section>

    {/* Mission & Vision */}
    <Section>
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-muted rounded-xl p-8">
          <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-gold" />
          </div>
          <h3 className="text-xl font-heading font-bold mb-3">Our Mission</h3>
          <p className="text-muted-foreground leading-relaxed">To provide world-class gymnastics training that develops athletic excellence, builds character, and fosters a lifelong love of the sport in a safe and supportive environment.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-muted rounded-xl p-8">
          <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4">
            <Eye className="w-6 h-6 text-gold" />
          </div>
          <h3 className="text-xl font-heading font-bold mb-3">Our Vision</h3>
          <p className="text-muted-foreground leading-relaxed">To be Brazil's leading gymnastics center, recognized for producing elite athletes while maintaining an inclusive community where every gymnast can thrive and reach their full potential.</p>
        </motion.div>
      </div>
    </Section>

    {/* Story */}
    <Section className="bg-muted">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <img src={facilityImage} alt="Elite Gymnastics facility" className="rounded-xl shadow-navy w-full" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-heading font-bold mb-6">Our Story</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>Founded in 2010 by former national gymnast Carlos Mendes, Elite Gymnastics began as a small training center in the heart of Pinheiros, São Paulo.</p>
            <p>Driven by a passion for gymnastics and a vision to create a world-class training environment, Carlos assembled a team of elite coaches and built a state-of-the-art facility equipped with the finest apparatus.</p>
            <p>Today, Elite Gymnastics is home to over 500 active students, multiple championship-winning teams, and a community of families united by their love for the sport.</p>
          </div>
        </motion.div>
      </div>
    </Section>

    {/* Coaches */}
    <Section>
      <SectionTitle subtitle="Certified professionals dedicated to your development">Our Coaching Team</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {coaches.map((coach, i) => (
          <motion.div
            key={coach.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-navy transition-shadow"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-navy flex items-center justify-center">
              <span className="text-2xl font-heading font-bold text-gold">{coach.name.split(" ").map(n => n[0]).join("")}</span>
            </div>
            <h3 className="font-heading font-bold text-lg">{coach.name}</h3>
            <p className="text-gold text-sm font-medium mb-2">{coach.role}</p>
            <p className="text-muted-foreground text-xs">{coach.experience} • {coach.specialty}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Achievements */}
    <Section className="gradient-navy">
      <SectionTitle light subtitle="A track record of excellence">Certifications & Achievements</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {achievements.map((a, i) => (
          <motion.div
            key={a}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-3 bg-navy-light/50 rounded-lg p-4 border border-navy-light/30"
          >
            <Award className="w-5 h-5 text-gold shrink-0" />
            <span className="text-primary-foreground/80 text-sm">{a}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  </>
);

export default About;
