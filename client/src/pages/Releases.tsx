import { motion } from "framer-motion";
import { useState } from "react";
import { Play, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { assetUrl } from "@/lib/utils";


interface Release {
  title: string;
  year: string;
  cover: string;
  link: string;
  credits: string;
  youtube?: string;
  appleMusic?: string;
  embedType: "bandcamp" | "spotify";
  bandcampTrackId?: string;
  spotifyAlbumId?: string;
  spotifyTrackId?: string;
  presave?: boolean;
  releaseDate?: string;
}

const releases: Release[] = [
  {
    title: "Believe In Me",
    year: "2026",
    cover: "/images/believe-in-me-cover.jpg",
    link: "https://open.spotify.com/track/7DgzC2Uiqjk5nmOFKJeV63",
    youtube: "https://www.youtube.com/watch?v=oZulCxtbWDM",
    appleMusic: "https://music.apple.com/us/song/believe-in-me-feat-jaekrys/6810014318",
    credits: "Written and performed by Gene Burke, featuring Jaekrys",
    embedType: "spotify",
    spotifyTrackId: "7DgzC2Uiqjk5nmOFKJeV63"
  },
  {
    title: "Just In Case",
    year: "2023",
    cover: "/images/just-in-case-cover.jpg",
    link: "https://open.spotify.com/album/2UUMRBmhdPHes2MbXQuiSI",
    youtube: "https://youtu.be/Q5jzdFzWQkE?si=5VWNq6HqCvgY516e",
    appleMusic: "https://music.apple.com/us/song/just-in-case/1688637450",
    credits: "Written, produced, and performed by Gene Burke",
    embedType: "spotify",
    spotifyAlbumId: "2UUMRBmhdPHes2MbXQuiSI"
  },
  {
    title: "Be Ye Strong",
    year: "2020",
    cover: "/images/be-ye-strong-cover.png",
    link: "https://open.spotify.com/album/32oflcy6N3dx266Sb9EtC5",
    youtube: "https://youtu.be/wGL-H5DMsZI?si=urayfW6JZDFMOtSb",
    appleMusic: "https://music.apple.com/us/song/be-ye-strong/1505961785",
    credits: "Written and performed by Gene Burke",
    embedType: "spotify",
    spotifyAlbumId: "32oflcy6N3dx266Sb9EtC5"
  },
  {
    title: "Creator G-d (Masterpiece)",
    year: "2025",
    cover: "/images/creator-gd-masterpiece-cover.jpg",
    link: "https://clearproject.bandcamp.com/track/creator-g-d-masterpiece-gene-fatima-burke",
    credits: "Written & Produced by Gene Burke, Performed by Jaelyn Neal Holland",
    embedType: "bandcamp",
    bandcampTrackId: "112738370"
  },
  {
    title: "No Hiding Place",
    year: "2025",
    cover: "/images/no-hiding-place-cover.jpg",
    link: "https://clearproject.bandcamp.com/track/no-hiding-place-gene-fatima-burke",
    credits: "Written by Fatima Burke & Gene Burke. Vocals: Malachi Holland and Jaelyn Neal Holland",
    embedType: "bandcamp",
    bandcampTrackId: "2270207985"
  },
  {
    title: "In The Beginning",
    year: "2025",
    cover: "/images/in-the-beginning-cover.jpg",
    link: "https://clearproject.bandcamp.com/track/in-the-beginning-gene-fatima-burke",
    credits: "Written by Fatima Burke. Produced by Gene Burke. Vocals: Jaelyn Neal Holland",
    embedType: "bandcamp",
    bandcampTrackId: "750808097"
  },
  {
    title: "So Good (Creator of Everything)",
    year: "2025",
    cover: "/images/so-good-cover.jpg",
    link: "https://clearproject.bandcamp.com/track/so-good-creator-of-everything-gene-fatima-burke",
    credits: "Written by Fatima Burke and Gene Burke. Vocals: Lyric Williams, Jamila Cole, Salt & Light Ensemble",
    embedType: "bandcamp",
    bandcampTrackId: "4172698508"
  },
  {
    title: "I Need You",
    year: "2025",
    cover: "/images/i-need-you-cover.jpg",
    link: "https://clearproject.bandcamp.com/track/i-need-you-gene-fatima-burke",
    credits: "Written, Performed, and Programmed by Gene Burke",
    embedType: "bandcamp",
    bandcampTrackId: "3596828836"
  },
  {
    title: "Day After Day",
    year: "2025",
    cover: "/images/day-after-day-cover.jpg",
    link: "https://clearproject.bandcamp.com/track/day-after-day-gene-fatima-burke",
    credits: "Written and Produced by Gene Burke. Vocals: Amir Johnson, Jaelyn Neal Holland, Jamila Cole, Charise Johnson",
    embedType: "bandcamp",
    bandcampTrackId: "221970352"
  }
];

export default function Releases() {
  const [selectedRelease, setSelectedRelease] = useState<Release | null>(null);

  const getBandcampEmbed = (trackId: string) => {
    return `https://bandcamp.com/EmbeddedPlayer/track=${trackId}/size=large/bgcol=1a1a1a/linkcol=c06c58/tracklist=false/artwork=small/transparent=true/`;
  };

  const getSpotifyEmbed = (id: string, type: "album" | "track" = "album") => {
    return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-24 pb-24 px-6 md:px-12">
      <div className="container mx-auto max-w-7xl">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl md:text-7xl text-white mb-16 md:mb-24 uppercase"
        >
          Selected <span className="text-accent">Works</span>
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 md:gap-y-24">
          {releases.map((release, index) => (
            <motion.div
              key={release.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col gap-6"
            >
              {/* Cover Art Container */}
              <div className="relative aspect-square w-full overflow-hidden bg-muted/10">
                <img 
                  src={assetUrl(release.cover)} 
                  alt={`${release.title} Cover Art`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-14 w-14 rounded-full border-white text-white hover:bg-white hover:text-black transition-colors"
                    onClick={() => setSelectedRelease(release)}
                  >
                    <Play className="h-6 w-6 fill-current" />
                  </Button>
                  {release.youtube && (
                    <a href={release.youtube} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-white text-white hover:bg-white hover:text-black transition-colors">
                        <ExternalLink className="h-6 w-6" />
                      </Button>
                    </a>
                  )}
                </div>

                {release.presave && (
                  <div className="absolute top-3 left-3 bg-accent text-black font-mono text-xs uppercase tracking-wider px-3 py-1">
                    Pre-Save
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <h3
                    className="font-display text-2xl text-white group-hover:text-accent transition-colors cursor-pointer uppercase"
                    onClick={() => setSelectedRelease(release)}
                  >
                    {release.title}
                  </h3>
                  <span className="font-mono text-sm text-muted-foreground">
                    {release.presave ? release.releaseDate : release.year}
                  </span>
                </div>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {release.credits}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Player Modal */}
      <Dialog open={!!selectedRelease} onOpenChange={() => setSelectedRelease(null)}>
        <DialogContent className="sm:max-w-lg bg-[#1a1a1a] border-white/10 p-0 overflow-hidden" showCloseButton={false}>
          <DialogTitle className="sr-only">{selectedRelease?.title || "Music Player"}</DialogTitle>
          {selectedRelease && (
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div>
                  <h3 className="font-display text-xl text-white uppercase">{selectedRelease.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground">{selectedRelease.year}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white/60 hover:text-white hover:bg-white/10"
                  onClick={() => setSelectedRelease(null)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              {/* Embedded Player */}
              <div className="w-full">
                {selectedRelease.presave ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-10 px-4 text-center">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">
                      Releasing {selectedRelease.releaseDate}
                    </p>
                    <a href={selectedRelease.link} target="_blank" rel="noopener noreferrer">
                      <Button className="bg-accent text-black hover:bg-accent/90">
                        Pre-Save on Spotify
                      </Button>
                    </a>
                  </div>
                ) : (
                  <>
                    {selectedRelease.embedType === "bandcamp" && selectedRelease.bandcampTrackId && (
                      <iframe
                        style={{ border: 0, width: "100%", height: "120px" }}
                        src={getBandcampEmbed(selectedRelease.bandcampTrackId)}
                        seamless
                        title={`${selectedRelease.title} - Bandcamp Player`}
                      />
                    )}
                    {selectedRelease.embedType === "spotify" && (selectedRelease.spotifyAlbumId || selectedRelease.spotifyTrackId) && (
                      <iframe
                        style={{ borderRadius: "0", width: "100%", height: selectedRelease.spotifyTrackId ? "152px" : "352px" }}
                        src={getSpotifyEmbed(
                          (selectedRelease.spotifyAlbumId ?? selectedRelease.spotifyTrackId)!,
                          selectedRelease.spotifyTrackId ? "track" : "album"
                        )}
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        title={`${selectedRelease.title} - Spotify Player`}
                      />
                    )}
                  </>
                )}
              </div>

              {/* Credits */}
              <div className="p-4 border-t border-white/10">
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {selectedRelease.credits}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">
                  {!selectedRelease.presave && (
                    <a
                      href={selectedRelease.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-accent hover:underline"
                    >
                      Open in {selectedRelease.embedType === "bandcamp" ? "Bandcamp" : "Spotify"} →
                    </a>
                  )}
                  {selectedRelease.appleMusic && (
                    <a
                      href={selectedRelease.appleMusic}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-accent hover:underline"
                    >
                      Listen on Apple Music →
                    </a>
                  )}
                  {selectedRelease.youtube && (
                    <a
                      href={selectedRelease.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-accent hover:underline"
                    >
                      Watch on YouTube →
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
