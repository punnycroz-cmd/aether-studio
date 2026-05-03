import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";

export function Hero() {
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const modeName = resolvedTheme === "dark" ? "The Grimoire" : "The Forge";
  const accentColor = resolvedTheme === "dark" ? "text-purple-400" : "text-emerald-500";
  const glowClass = resolvedTheme === "dark" ? "glow-purple" : "glow-emerald";

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20">
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/assets/hero-bg.png" 
          alt="Mystical atmosphere" 
          className="w-full h-full object-cover opacity-60 dark:opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/50 to-background" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/50 glass-panel mb-6`}>
            <span className={`w-2 h-2 rounded-full ${resolvedTheme === 'dark' ? 'bg-purple-500' : 'bg-emerald-500'} animate-pulse`} />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Enter {modeName}</span>
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-foreground max-w-5xl leading-[1.1] mb-6"
        >
          Speak the words. <br />
          <span className={`${accentColor} ${resolvedTheme === 'dark' ? 'text-glow-purple' : 'text-glow-emerald'}`}>
            Conjure the vision.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 font-light"
        >
          Aether Studio merges ancient grimoire aesthetics with cutting-edge AI. 
          Write your incantation, and watch the machine dream your imagination into reality.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Button 
            size="lg" 
            className={`h-14 px-8 text-base rounded-full ${glowClass} transition-all duration-300 hover:scale-105 bg-primary text-primary-foreground border-none`}
          >
            Begin Incantation
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="h-14 px-8 text-base rounded-full glass-panel hover:bg-accent/10 border-border/50"
          >
            Explore The Vault
          </Button>
        </motion.div>

        {/* Floating elements to add life */}
        <motion.div 
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, 2, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/4 left-10 md:left-32 w-24 h-24 opacity-20 blur-xl rounded-full bg-primary"
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -3, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-1/3 right-10 md:right-32 w-32 h-32 opacity-20 blur-xl rounded-full bg-secondary"
        />
      </div>
    </section>
  );
}
