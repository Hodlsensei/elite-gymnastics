import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionTitle } from "@/components/SectionComponents";
import { X } from "lucide-react";
import kidsImg from "@/assets/kids-gymnastics.jpg";
import teenImg from "@/assets/teen-gymnastics.jpg";
import adultImg from "@/assets/adult-gymnastics.jpg";
import competitiveImg from "@/assets/competitive-gymnastics.jpg";
import privateImg from "@/assets/private-coaching.jpg";
import facilityImg from "@/assets/facility.jpg";
import teamImg from "@/assets/team-celebration.jpg";
import heroImg from "@/assets/hero-gymnastics.jpg";

const categories = ["All", "Training", "Facility", "Events"];

const images = [
  { src: heroImg, alt: "Aerial gymnastics routine", category: "Training" },
  { src: kidsImg, alt: "Kids gymnastics class", category: "Training" },
  { src: teenImg, alt: "Teen balance beam training", category: "Training" },
  { src: adultImg, alt: "Adult fitness gymnastics", category: "Training" },
  { src: competitiveImg, alt: "Competitive vault performance", category: "Events" },
  { src: facilityImg, alt: "Elite Gymnastics facility", category: "Facility" },
  { src: privateImg, alt: "Private coaching session", category: "Training" },
  { src: teamImg, alt: "Team celebration", category: "Events" },
];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? images : images.filter((img) => img.category === filter);

  return (
    <>
      <section className="relative py-20 md:py-28 gradient-navy">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground mb-4">
              Our <span className="text-gradient-gold">Gallery</span>
            </h1>
            <p className="text-lg text-primary-foreground/70">See our athletes, facilities, and competitions in action.</p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((img, i) => (
            <motion.div
              key={img.alt + filter}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="cursor-pointer group overflow-hidden rounded-xl"
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy-dark/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground" onClick={() => setLightbox(null)}>
              <X className="w-8 h-8" />
            </button>
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="max-w-full max-h-[85vh] rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
