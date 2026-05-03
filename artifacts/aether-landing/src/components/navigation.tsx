import React from "react";
import { Link } from "wouter";
import { ThemeToggle } from "./theme-toggle";
import { useTheme } from "next-themes";

export function Navigation() {
  const { resolvedTheme } = useTheme();
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-background/40 border-b border-border/40 py-4">
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 relative flex items-center justify-center rounded-full bg-accent/20 dark:bg-primary/20 overflow-hidden">
            <img 
              src="/assets/favicon.webp" 
              alt="Aether Studio" 
              className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-500" 
            />
          </div>
          <span className="font-serif font-bold text-xl tracking-widest text-foreground">
            AETHER
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            {resolvedTheme === "dark" ? "The Grimoire" : "The Forge"}
          </a>
          <a href="#gallery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            The Aether
          </a>
          <a href="#workflow" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Incantations
          </a>
        </nav>
        
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button className="hidden md:flex items-center justify-center px-6 py-2 rounded-full bg-primary text-primary-foreground font-medium text-sm transition-all hover:opacity-90 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.3)] dark:shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            Start Conjuring
          </button>
        </div>
      </div>
    </header>
  );
}
