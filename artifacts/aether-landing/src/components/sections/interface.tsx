import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Play } from "lucide-react";

export function Interface() {
  const { resolvedTheme } = useTheme();

  return (
    <section id="workflow" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            The Alchemist's <span className={resolvedTheme === "dark" ? "text-purple-400" : "text-emerald-500"}>Canvas</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            An interface designed for deep focus. No clutter, no distractions.
            Just you and the machine, shaping reality.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden glass-panel border-border/50 p-2 md:p-4 bg-background/50 shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-50" />
          
          <div className="relative rounded-2xl overflow-hidden border border-border/40 bg-card">
            {/* Window header */}
            <div className="h-10 border-b border-border/40 flex items-center px-4 gap-2 bg-muted/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="ml-4 text-xs font-mono text-muted-foreground flex-1 text-center pr-12">
                Aether Studio — The Forge
              </div>
            </div>
            
            {/* App UI Mockup */}
            <div className="flex h-[400px] md:h-[600px] bg-background">
              {/* Sidebar */}
              <div className="hidden md:flex w-64 border-r border-border/40 flex-col p-4 bg-muted/10">
                <div className="font-serif font-bold text-sm mb-6 text-muted-foreground uppercase tracking-widest">Incantations</div>
                <div className="space-y-2">
                  <div className="p-2 rounded-md bg-primary/10 text-primary text-sm font-medium border border-primary/20">Current Spell</div>
                  <div className="p-2 rounded-md text-muted-foreground text-sm hover:bg-muted/50 transition-colors">History</div>
                  <div className="p-2 rounded-md text-muted-foreground text-sm hover:bg-muted/50 transition-colors">Saved Formulas</div>
                </div>
              </div>
              
              {/* Main Content */}
              <div className="flex-1 flex flex-col relative">
                {/* Image Area */}
                <div className="flex-1 p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
                   <img 
                    src="/assets/screenshot-1777781032747.png" 
                    alt="Aether Studio Interface" 
                    className="w-full h-full object-cover absolute inset-0 opacity-20 blur-sm"
                  />
                  <div className="relative z-10 w-full max-w-md aspect-square rounded-xl border border-white/10 shadow-2xl overflow-hidden bg-black/50 backdrop-blur-sm flex items-center justify-center group">
                    <img 
                      src="/assets/gallery-architectural.png" 
                      alt="Generated Artwork" 
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                
                {/* Prompt Area */}
                <div className="h-32 border-t border-border/40 p-4 bg-card z-20">
                  <div className="flex gap-4 h-full">
                    <textarea 
                      className="flex-1 resize-none bg-transparent border-none focus:ring-0 text-foreground placeholder:text-muted-foreground font-sans text-lg outline-none"
                      placeholder="Speak your vision..."
                      value="ancient magical observatory tower, gothic fantasy architecture, glowing stained glass windows, set against a starlit night sky with a giant nebula, mystical energy..."
                      readOnly
                    />
                    <div className="w-16 flex items-center justify-center">
                      <button className={`w-14 h-14 rounded-full flex items-center justify-center bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform ${resolvedTheme === 'dark' ? 'glow-purple' : 'glow-emerald'}`}>
                        <Play className="w-6 h-6 fill-current ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
