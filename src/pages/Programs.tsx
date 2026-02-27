import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Section, SectionTitle } from "@/components/SectionComponents";
import { Clock, Users, Star, ChevronRight } from "lucide-react";
import kidsImg from "@/assets/kids-gymnastics.jpg";
import teenImg from "@/assets/teen-gymnastics.jpg";
import adultImg from "@/assets/adult-gymnastics.jpg";
import competitiveImg from "@/assets/competitive-gymnastics.jpg";
import privateImg from "@/assets/private-coaching.jpg";

const programs = [
  {
    title: "Kids Gymnastics",
    ages: "Ages 3-8",
    image: kidsImg,
    description: "A fun, safe introduction to gymnastics that builds coordination, strength, and confidence. Our kids program focuses on fundamental movement skills through playful activities and structured learning.",
    benefits: ["Motor skill development", "Increased flexibility & strength", "Social skills & teamwork", "Building confidence"],
    schedule: "Mon, Wed, Fri • 9:00 AM - 10:30 AM & 2:00 PM - 3:30 PM",
  },
  {
    title: "Teen Gymnastics",
    ages: "Ages 9-17",
    image: teenImg,
    description: "Challenging programs that push boundaries and develop advanced skills. Teens learn complex routines, build discipline, and compete at regional and national levels.",
    benefits: ["Advanced skill development", "Competition preparation", "Physical conditioning", "Leadership & discipline"],
    schedule: "Mon-Fri • 4:00 PM - 6:00 PM | Sat • 9:00 AM - 12:00 PM",
  },
  {
    title: "Adult Gymnastics",
    ages: "Ages 18+",
    image: adultImg,
    description: "It's never too late to start! Our adult program welcomes all experience levels, from complete beginners to former gymnasts looking to get back in shape.",
    benefits: ["Full-body fitness", "Stress relief & flexibility", "Community & fun", "Learn at your own pace"],
    schedule: "Tue, Thu • 7:00 PM - 8:30 PM | Sat • 10:00 AM - 11:30 AM",
  },
  {
    title: "Competitive Training",
    ages: "All Ages",
    image: competitiveImg,
    description: "Elite-level training for gymnasts aiming to compete at state, national, and international levels. Our competitive program develops champions through rigorous training and expert coaching.",
    benefits: ["Competition routines", "Mental toughness training", "Strength & conditioning", "Competition travel support"],
    schedule: "Mon-Sat • By invitation and assessment",
  },
  {
    title: "Private Coaching",
    ages: "All Ages",
    image: privateImg,
    description: "One-on-one sessions tailored to your specific goals. Whether you're working on a particular skill, preparing for a competition, or just want personalized attention, our private coaching delivers results.",
    benefits: ["Personalized training plan", "Flexible scheduling", "Focused skill development", "Accelerated progress"],
    schedule: "By appointment • Flexible hours",
  },
];

const Programs = () => (
  <>
    <section className="relative py-20 md:py-28 gradient-navy">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground mb-4">
            Our <span className="text-gradient-gold">Programs</span>
          </h1>
          <p className="text-lg text-primary-foreground/70">Expert-led programs designed for every age, level, and ambition.</p>
        </motion.div>
      </div>
    </section>

    {programs.map((prog, i) => (
      <Section key={prog.title} className={i % 2 === 0 ? "" : "bg-muted"}>
        <div className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? "md:[direction:rtl]" : ""}`}>
          <motion.div
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={i % 2 !== 0 ? "md:[direction:ltr]" : ""}
          >
            <img src={prog.image} alt={prog.title} className="rounded-xl shadow-navy w-full h-64 md:h-80 object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={i % 2 !== 0 ? "md:[direction:ltr]" : ""}
          >
            <div className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-semibold rounded-full mb-3 border border-gold/20">
              {prog.ages}
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">{prog.title}</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">{prog.description}</p>
            <ul className="space-y-2 mb-4">
              {prog.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-gold shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Clock className="w-4 h-4 text-gold" />
              {prog.schedule}
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gold text-primary font-semibold rounded-md hover:bg-gold-light transition-colors text-sm shadow-gold"
            >
              Enroll Now <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </Section>
    ))}
  </>
);

export default Programs;
