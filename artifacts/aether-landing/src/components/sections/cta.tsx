import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";

export function CTA() {
  const { resolvedTheme } = useTheme();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background z-0" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto glass-panel p-12 md:p-20 rounded-[3rem] border border-primary/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          
          <img 
            src="/assets/favicon.webp" 
            alt="Lantern" 
            className="w-16 h-16 mx-auto mb-8 animate-pulse"
          />
          
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            The Aether Awaits
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            Join thousands of creators who have already discovered the power of true artistic generation.
          </p>
          
          <Button 
            size="lg" 
            className={`h-16 px-10 text-lg rounded-full transition-all duration-300 hover:scale-105 bg-foreground text-background hover:bg-foreground/90 border-none ${resolvedTheme === 'dark' ? 'glow-parchment' : 'glow-emerald'}`}
          >
            Open The Grimoire
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
