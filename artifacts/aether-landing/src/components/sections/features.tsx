import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import { Sparkles, Wand2, Layers, Zap } from "lucide-react";

const features = [
  {
    title: "Ancient Wisdom, Modern Power",
    description: "Our neural architecture is trained on centuries of artistic technique, bringing classical mastery to digital generation.",
    icon: Wand2
  },
  {
    title: "The Grimoire Engine",
    description: "Write your prompts as incantations. Our natural language processor understands intent, mood, and atmospheric nuance.",
    icon: Sparkles
  },
  {
    title: "Infinite Layers",
    description: "Separate elements of your conjured image into distinct dimensional layers for perfect post-processing control.",
    icon: Layers
  },
  {
    title: "Instant Materialization",
    description: "Watch your visions form from the aether in real-time with our proprietary rendering pipeline.",
    icon: Zap
  }
];

export function Features() {
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  
  const accentColor = resolvedTheme === "dark" ? "text-purple-400" : "text-emerald-500";
  const bgGlow = resolvedTheme === "dark" ? "bg-purple-500/10" : "bg-emerald-500/10";
  const iconBg = resolvedTheme === "dark" ? "bg-purple-500/20" : "bg-emerald-500/20";

  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Tools of the <span className={accentColor}>Archmage</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            The Aether Studio grants you absolute control over the generation process. 
            We provide the spellbook, you provide the imagination.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${accentColor}`} />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative flex justify-center"
          >
            <div className={`absolute inset-0 ${bgGlow} blur-[100px] rounded-full`} />
            <img 
              src="/assets/grimoire-book.png" 
              alt="The Grimoire Spellbook" 
              className="w-full max-w-md relative z-10 drop-shadow-2xl animate-[floating_6s_ease-in-out_infinite]"
              style={{
                animation: 'floating 6s ease-in-out infinite'
              }}
            />
            
            <style>{`
              @keyframes floating {
                0% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-20px) rotate(2deg); }
                100% { transform: translateY(0px) rotate(0deg); }
              }
            `}</style>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
