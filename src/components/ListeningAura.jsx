import { Waves } from "lucide-react";

const auraColors = [
  { color: "#FF6B6B", label: "Pop", percentage: 35 },
  { color: "#4ECDC4", label: "Electronic", percentage: 25 },
  { color: "#FFE66D", label: "Indie", percentage: 20 },
  { color: "#A78BFA", label: "R&B", percentage: 15 },
  { color: "#F472B6", label: "Hip-Hop", percentage: 5 },
];

export function ListeningAura() {
  return (
    <div className="relative rounded-2xl overflow-hidden glass p-6">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-primary/50 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-accent/50 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full bg-blue-500/50 blur-3xl animate-float" style={{ animationDelay: "4s" }} />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Waves className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Your Listening Aura</h3>
        </div>

        {/* Aura Visualization */}
        <div className="flex items-center justify-center my-6">
          <div className="relative w-32 h-32">
            {auraColors.map((item, index) => (
              <div
                key={item.label}
                className="absolute inset-0 rounded-full animate-pulse-slow"
                style={{
                  background: `radial-gradient(circle, ${item.color}40 0%, transparent 70%)`,
                  transform: `scale(${1 + index * 0.15})`,
                  animationDelay: `${index * 0.5}s`,
                }}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gradient">89%</span>
            </div>
          </div>
        </div>

        {/* Genre Breakdown */}
        <div className="space-y-2">
          {auraColors.slice(0, 3).map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm flex-1">{item.label}</span>
              <span className="text-sm text-muted-foreground">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
