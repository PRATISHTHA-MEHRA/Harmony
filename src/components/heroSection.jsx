import { Play, Shuffle } from "lucide-react";
import { Button } from "./ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export function HeroSection() {
  return (
    <section className="relative h-80 rounded-2xl overflow-hidden mb-8">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-8">
        <p className="text-primary font-medium mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Featured Playlist
        </p>
        <h1 className="text-5xl font-bold mb-2">
          Aurora <span className="text-gradient">Nights</span>
        </h1>
        <p className="text-muted-foreground mb-6 max-w-md">
          A curated journey through ambient soundscapes and ethereal melodies. 
          Perfect for late-night coding sessions or stargazing.
        </p>
        <div className="flex items-center gap-4">
          <Button variant="gradient" size="lg" className="gap-2">
            <Play className="w-5 h-5 fill-current" />
            Play Now
          </Button>
          <Button variant="glass" size="lg" className="gap-2">
            <Shuffle className="w-5 h-5" />
            Shuffle
          </Button>
        </div>
      </div>
    </section>
  );
}
