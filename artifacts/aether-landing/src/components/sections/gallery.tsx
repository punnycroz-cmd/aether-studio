import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";

const artworks = [
  {
    src: "/assets/gallery-landscape.png",
    prompt: "Epic high fantasy landscape, floating islands, ancient crystal spires",
    author: "Elara Nightshade",
    speed: 0.8
  },
  {
    src: "/assets/gallery-portrait.png",
    prompt: "Ethereal portrait of an elven sorceress, glowing emerald eyes",
    author: "Kaelen Void",
    speed: 1.2
  },
  {
    src: "/assets/gallery-architectural.png",
    prompt: "Ancient magical observatory tower, gothic fantasy architecture",
    author: "Lyra Starweaver",
    speed: 0.9
  }
];

export function Gallery() {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const accentColor = resolvedTheme === "dark" ? "text-purple-400" : "text-emerald-500";

  return (
    <section id="gallery" ref={containerRef} className="py-32 relative bg-accent/5 dark:bg-black/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold mb-4"
            >
              Visions from <span className={accentColor}>The Aether</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Masterpieces conjured by our community of Archmages.
            </motion.p>
          </div>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="px-6 py-3 rounded-full border border-border glass-panel hover:bg-foreground/5 transition-colors font-medium text-sm whitespace-nowrap"
          >
            Enter The Vault
          </motion.button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {artworks.map((art, idx) => {
            const y = useTransform(scrollYProgress, [0, 1], [100 * art.speed, -100 * art.speed]);
            
            return (
              <motion.div 
                key={idx}
                style={{ y, opacity: 1 }} // Fallback opacity since we want parallax, but we also want fade in
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-muted/20"
              >
                <img 
                  src={art.src} 
                  alt={art.prompt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <p className="text-white/90 text-sm font-medium mb-2 italic">"{art.prompt}"</p>
                  <p className="text-white/60 text-xs">— Conjured by {art.author}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
