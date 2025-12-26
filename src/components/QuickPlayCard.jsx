import { Play } from "lucide-react";
import { Button } from "./ui/button";

export function QuickPlayCard({ title, image }) {
  return (
    <div className="group flex cursor-pointer items-center overflow-hidden rounded-md bg-secondary/50 transition-all duration-300 hover:bg-secondary">
      <img
        src={image}
        alt={title}
        className="h-12 w-12 object-cover"
      />

      <span className="flex-1 truncate px-4 text-sm font-medium">
        {title}
      </span>

      <Button
        variant="gradient"
        size="iconSm"
        className="mr-2 opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
      >
        <Play className="h-4 w-4 fill-current ml-0.5" />
      </Button>
    </div>
  );
}
