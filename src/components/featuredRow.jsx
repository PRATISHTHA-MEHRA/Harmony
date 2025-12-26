import { ChevronRight } from "lucide-react";
import { MusicCard } from "./MusicCard";
import { Button } from "./ui/button";

export function FeaturedRow({ title, items }) {
  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 text-muted-foreground hover:text-foreground"
        >
          Show all
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item, index) => (
          <MusicCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
}
