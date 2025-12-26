import { Sidebar } from "@/components/Sidebar";
import { PlayerBar } from "@/components/PlayerBar";
import { HeroSection } from "@/components/HeroSection";
import { MoodSelector } from "@/components/MoodSelector";
import { FeaturedRow } from "@/components/FeaturedRow";
import { ListeningAura } from "@/components/ListeningAura";
import { QuickPlayCard } from "@/components/QuickPlayCard";

const recentlyPlayed = [
  { title: "After Hours", subtitle: "The Weeknd", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop" },
  { title: "Random Access", subtitle: "Daft Punk", image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=300&h=300&fit=crop" },
  { title: "Currents", subtitle: "Tame Impala", image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=300&h=300&fit=crop" },
  { title: "Discovery", subtitle: "Daft Punk", image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop" },
  { title: "In Rainbows", subtitle: "Radiohead", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop" },
];

const forYou = [
  { title: "Midnight Indie", subtitle: "Based on your mood", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop", type: "playlist" },
  { title: "Lo-Fi Study", subtitle: "Focus playlist", image: "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?w=300&h=300&fit=crop", type: "playlist" },
  { title: "Electronic Dreams", subtitle: "Synthwave vibes", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop", type: "playlist" },
  { title: "Acoustic Mornings", subtitle: "Peaceful start", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop", type: "playlist" },
  { title: "Night Drive Mix", subtitle: "Late night jams", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop", type: "playlist" },
];

const trendingArtists = [
  { title: "The Weeknd", subtitle: "Artist", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop", type: "artist" },
  { title: "Billie Eilish", subtitle: "Artist", image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop", type: "artist" },
  { title: "Tyler, The Creator", subtitle: "Artist", image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop", type: "artist" },
  { title: "Kendrick Lamar", subtitle: "Artist", image: "https://images.unsplash.com/photo-1468164016595-6108e4c60c8b?w=300&h=300&fit=crop", type: "artist" },
  { title: "SZA", subtitle: "Artist", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&h=300&fit=crop", type: "artist" },
];

const quickPlay = [
  { title: "Liked Songs", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop" },
  { title: "Daily Mix 1", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop" },
  { title: "Discover Weekly", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&h=100&fit=crop" },
  { title: "Chill Vibes", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&h=100&fit=crop" },
  { title: "Focus Flow", image: "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?w=100&h=100&fit=crop" },
  { title: "Night Owl", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&h=100&fit=crop" },
];

const Index = () => {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {/* ⬇️ Add max-width + center */}
          <div className="mx-auto w-full max-w-[1600px] px-6 pb-8 pt-6">
            
            {/* Quick play */}
            <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {quickPlay.map((item, index) => (
                <QuickPlayCard key={index} {...item} />
              ))}
            </div>

            <HeroSection />

            {/* Main content */}
            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-4">
              <div className="lg:col-span-3 space-y-10">
                <MoodSelector />
                <FeaturedRow title="Recently Played" items={recentlyPlayed} />
                <FeaturedRow title="Made For You" items={forYou} />
                <FeaturedRow title="Trending Artists" items={trendingArtists} />
              </div>

              {/* Right rail */}
              <div className="lg:col-span-1">
                <ListeningAura />
              </div>
            </div>
          </div>
        </main>

        <PlayerBar />
      </div>
    </div>
  );
};


export default Index;
