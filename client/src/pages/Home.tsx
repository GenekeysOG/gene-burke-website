import { Link, useLocation } from "wouter";
import { assetUrl, cn } from "@/lib/utils";
import { pathFor } from "@/lib/basePath";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Instagram, Linkedin, Youtube, Music, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Shared styles for the hero call-to-action buttons: bold 15–16px label for legibility,
// and a white focus ring with a dark gap so keyboard focus shows on the orange button and over the photo.
const ctaBase =
  "h-auto rounded-none border px-8 py-4 font-mono text-[15px] md:text-base font-bold uppercase tracking-widest text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function Home() {
  const [, setLocation] = useLocation();
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  useEffect(() => {
    document.title = "Gene Burke | Gospel & Jazz Musician, Pianist & Music Educator";
  }, []);

  const handleLessonsClick = () => {
    setIsBookModalOpen(false);
    window.location.href = "https://masterkeystudio.com";
  };

  const handleCollaborationClick = () => {
    setIsBookModalOpen(false);
    setLocation(pathFor("/contact"));
  };

  return (
    // svh (not vh/screen) so the page fits the visible area on phones while the browser toolbars are showing
    <div className="relative min-h-svh w-full overflow-hidden bg-background text-foreground">
      {/* The Book dialog wraps the page so its trigger (the Book button) can live in the hero.
          Using DialogTrigger gives aria-haspopup/aria-expanded and returns focus to Book on close. */}
      <Dialog open={isBookModalOpen} onOpenChange={setIsBookModalOpen}>
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Overlays for text readability: an overall dim, plus darker scrims behind the title (top) and buttons (bottom) */}
        <div className="absolute inset-0 z-10 bg-black/25" />
        <div className="absolute inset-x-0 top-0 z-10 h-1/2 bg-gradient-to-b from-black/85 via-black/50 to-transparent md:h-full md:bg-gradient-to-br md:from-black/85 md:from-0% md:via-black/30 md:via-30% md:to-transparent md:to-55%" />
        <div className="absolute inset-x-0 bottom-0 z-10 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />
        <img 
          src={assetUrl("/images/gene-burke-hero-stage.jpg")} 
          alt="Gene Burke performing on stage at a Yamaha keyboard" 
          // Mobile: taller than the hero and pulled up, so Gene's face stays clear of the buttons
          className="absolute inset-x-0 -top-[15%] h-[115%] w-full object-cover object-[46%_50%] md:top-0 md:h-full md:object-[50%_55%]"
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-20 flex min-h-svh flex-col justify-between p-6 md:p-12">
        {/* Top Section - Identity */}
        {/* Mobile: centered at top, Desktop: left-aligned */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-14 text-center md:mt-0 md:text-left"
        >
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.9] tracking-normal text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]">
            Gene <span className="text-[#E07A3F]">Burke</span>
          </h1>
          <h2 className="mt-3 font-mono text-sm md:text-base font-bold tracking-widest uppercase text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.8)] md:pl-[4px]">
            <span className="block md:inline">Gospel & Jazz Musician</span>
            <span className="hidden md:inline">,</span>
            <br className="hidden md:block" />
            <span className="block md:inline">Pianist & Music Educator</span>
          </h2>
        </motion.div>

        {/* Center/Bottom Section - CTA and Socials */}
        {/* Mobile: centered in middle, Desktop: bottom left/right split */}
        <div className="flex flex-1 flex-col items-center justify-end gap-6 pb-16 md:pb-0 md:flex-none md:flex-row md:items-end md:justify-between md:gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="grid grid-cols-2 gap-3 md:flex md:items-start md:gap-4"
          >
            <DialogTrigger asChild>
              <Button 
                size="lg" 
                className={cn(ctaBase, "border-[#BB5A25] bg-[#BB5A25] hover:bg-[#A34E20] hover:border-[#A34E20]")}
              >
                Book<span className="sr-only"> Gene for lessons or a collaboration</span>
              </Button>
            </DialogTrigger>
            {/* A single link styled as a button (not a <button> nested in an <a>) */}
            <Button asChild size="lg" className={cn(ctaBase, "border-white/60 bg-[#1a1a1a]/70 backdrop-blur-sm hover:bg-white hover:text-black hover:border-white")}>
              <Link href={pathFor("/releases")}>Listen</Link>
            </Button>
          </motion.div>

          {/* Footer Socials */}
          {/* Mobile: centered below CTA, Desktop: right-aligned at bottom */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex gap-6 text-white md:absolute md:bottom-12 md:right-12"
          >
            <a 
              href="https://www.instagram.com/genejburke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors hover:scale-110 transform duration-200"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6 stroke-[1.5]" />
            </a>
            <a 
              href="https://www.youtube.com/@genejburke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors hover:scale-110 transform duration-200"
              aria-label="YouTube"
            >
              <Youtube className="h-6 w-6 stroke-[1.5]" />
            </a>
            <a 
              href="https://www.linkedin.com/in/genekeysburke/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors hover:scale-110 transform duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6 stroke-[1.5]" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Book Modal */}
        <DialogContent className="bg-[#fdfbf7] border border-[#1a1a1a]/10 text-[#1a1a1a] max-w-md">
          <DialogHeader className="text-center space-y-2">
            <DialogTitle className="font-display font-normal text-3xl text-[#1a1a1a] uppercase">
              Book <span className="text-[#BB5A25]">Gene</span>
            </DialogTitle>
            <p className="font-mono text-xs uppercase tracking-widest text-[#1a1a1a]/60">
              Click the option that best fits what you're looking for.
            </p>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 pt-6">
            <button
              onClick={handleLessonsClick}
              className="group flex items-center gap-4 p-6 border border-[#1a1a1a]/20 rounded-none bg-transparent hover:bg-[#BB5A25] hover:border-[#BB5A25] transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-[#1a1a1a]/30 group-hover:border-white/50 transition-colors">
                <Music className="h-6 w-6 text-[#BB5A25] group-hover:text-white transition-colors" />
              </div>
              <div className="text-left">
                <h3 className="font-mono text-sm uppercase tracking-widest text-[#1a1a1a] group-hover:text-white transition-colors">
                  Lessons
                </h3>
                <p className="text-xs text-[#1a1a1a]/60 group-hover:text-white/80 transition-colors mt-1">
                  Piano instruction for all ages & skill levels
                </p>
              </div>
            </button>
            <button
              onClick={handleCollaborationClick}
              className="group flex items-center gap-4 p-6 border border-[#1a1a1a]/20 rounded-none bg-transparent hover:bg-[#BB5A25] hover:border-[#BB5A25] transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-[#1a1a1a]/30 group-hover:border-white/50 transition-colors">
                <Users className="h-6 w-6 text-[#BB5A25] group-hover:text-white transition-colors" />
              </div>
              <div className="text-left">
                <h3 className="font-mono text-sm uppercase tracking-widest text-[#1a1a1a] group-hover:text-white transition-colors">
                  Collaboration
                </h3>
                <p className="text-xs text-[#1a1a1a]/60 group-hover:text-white/80 transition-colors mt-1">
                  Live performances, sessions & creative projects
                </p>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
