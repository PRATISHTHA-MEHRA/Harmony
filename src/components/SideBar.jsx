import { Home, Search, Library, PlusCircle, Heart, Music2, Radio, Mic2, Disc3 } from "lucide-react";
import { Button } from "./ui/button";

const mainNavItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Search, label: "Search" },
  { icon: Library, label: "Your Library" },
];

const libraryItems = [
  { icon: PlusCircle, label: "Create Playlist" },
  { icon: Heart, label: "Liked Songs" },
];

const moodPlaylists = [
  { name: "Chill Vibes", color: "from-blue-500 to-teal-400" },
  { name: "Focus Flow", color: "from-orange-500 to-yellow-400" },
  { name: "Night Drive", color: "from-purple-600 to-pink-500" },
  { name: "Morning Energy", color: "from-green-500 to-emerald-400" },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-background flex flex-col h-full border-r border-border/50">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <Music2 className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold text-gradient">Aurafy</span>
      </div>

      {/* Main Navigation */}
      <nav className="px-3 space-y-1">
        {mainNavItems.map((item) => (
          <Button
            key={item.label}
            variant={item.active ? "secondary" : "ghost"}
            className={`w-full justify-start gap-4 h-12 rounded-lg ${
              item.active ? "bg-secondary text-foreground" : "text-muted-foreground"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </Button>
        ))}
      </nav>

      {/* Library Section */}
      <div className="px-3 mt-8">
        <div className="space-y-1">
          {libraryItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start gap-4 h-12 rounded-lg text-muted-foreground hover:text-foreground"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="mx-6 my-4 h-px bg-border" />

      {/* Mood Playlists */}
      <div className="px-3 flex-1 overflow-y-auto">
        <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Your Moods
        </p>
        <div className="space-y-1">
          {moodPlaylists.map((playlist) => (
            <button
              key={playlist.name}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors text-left"
            >
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${playlist.color}`} />
              {playlist.name}
            </button>
          ))}
        </div>
      </div>

      {/* Unique Feature: Listen Together */}
      <div className="p-4 mx-3 mb-3 rounded-xl glass">
        <div className="flex items-center gap-2 mb-2">
          <Radio className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-medium">Listen Together</span>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Start a session with friends
        </p>
        <Button variant="gradient" size="sm" className="w-full">
          Create Room
        </Button>
      </div>
    </aside>
  );
}
