import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Volume2, 
  Maximize2,
  ListMusic,
  Mic2,
  Heart
} from "lucide-react";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { useState } from "react";

export function PlayerBar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [progress, setProgress] = useState([35]);
  const [volume, setVolume] = useState([75]);

  return (
    <footer className="h-24 border-t border-border/50 bg-background/95 backdrop-blur-xl px-4 flex items-center justify-between">
      {/* Current Track */}
      <div className="flex items-center gap-4 w-[30%]">
        <div className="w-14 h-14 rounded-lg overflow-hidden bg-secondary relative group">
          <img 
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop" 
            alt="Album art"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Maximize2 className="w-4 h-4" />
          </div>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium truncate hover:underline cursor-pointer">
            Blinding Lights
          </span>
          <span className="text-xs text-muted-foreground truncate hover:underline cursor-pointer">
            The Weeknd
          </span>
        </div>
        <Button 
          variant="ghost" 
          size="iconSm"
          onClick={() => setIsLiked(!isLiked)}
          className={isLiked ? "text-primary" : "text-muted-foreground"}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
        </Button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2 w-[40%] max-w-xl">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="iconSm" className="text-muted-foreground hover:text-foreground">
            <Shuffle className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-foreground">
            <SkipBack className="w-5 h-5 fill-current" />
          </Button>
          <Button 
            variant="player" 
            size="iconLg"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="text-foreground">
            <SkipForward className="w-5 h-5 fill-current" />
          </Button>
          <Button variant="ghost" size="iconSm" className="text-muted-foreground hover:text-foreground">
            <Repeat className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-xs text-muted-foreground w-10 text-right">1:24</span>
          <Slider 
            value={progress} 
            onValueChange={setProgress}
            max={100} 
            step={1}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10">3:22</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 w-[30%] justify-end">
        <Button variant="ghost" size="iconSm" className="text-muted-foreground hover:text-foreground">
          <Mic2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="iconSm" className="text-muted-foreground hover:text-foreground">
          <ListMusic className="w-4 h-4" />
        </Button>
        <div className="flex items-center gap-2 w-32">
          <Volume2 className="w-4 h-4 text-muted-foreground" />
          <Slider 
            value={volume} 
            onValueChange={setVolume}
            max={100} 
            step={1}
            className="flex-1"
          />
        </div>
        <Button variant="ghost" size="iconSm" className="text-muted-foreground hover:text-foreground">
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>
    </footer>
  );
}
