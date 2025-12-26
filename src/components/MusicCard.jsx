import { Play } from "lucide-react";
import { Button } from "./ui/button";

export function MusicCard({ title, subtitle, image, type = "album" }) {
  return (
    <div className="group cursor-pointer rounded-xl bg-card/50 p-4 transition-all duration-300 hover:bg-card">
      <div className="relative mb-4">
        <div
          className={`aspect-square overflow-hidden shadow-lg ${
            type === "artist" ? "rounded-full" : "rounded-lg"
          }`}
        >
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <Button
          variant="gradient"
          size="iconLg"
          className="absolute bottom-2 right-2 translate-y-2 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Play className="h-5 w-5 fill-current ml-0.5" />
        </Button>
      </div>

      <h3 className="truncate font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-1 truncate text-sm text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
}
