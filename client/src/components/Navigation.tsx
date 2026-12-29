import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { pathFor } from "@/lib/basePath";
import { useMenuSwipe } from "@/hooks/useMenuSwipe";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const isHomePage = location === "/";
  // Look Up Radio page now shows the home link with dark background

  // Pages where the home link is hidden (no background needed)
  const hideHomeLinkPages = isHomePage;

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // On phones, swipe left to open the menu and right to close it
  useMenuSwipe(isOpen, setIsOpen);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Bio", path: "/bio" },
    { name: "Releases", path: "/releases" },
    { name: "Projects", path: "/projects" },
    { name: "Schedule", path: "/schedule" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      hideHomeLinkPages
        ? "text-white px-4 pt-4 md:px-10 md:pt-10" // aligns with the hero's p-6 / md:p-12 content edge
        : "py-4 text-white bg-background/90 backdrop-blur-sm"
    )}>
      <div className={cn("flex items-center justify-between", !isHomePage && "container")}>
        {/* Identity Line - Only visible on non-home pages */}
        <Link
          href={pathFor("/")}
          // Hidden on the home page (the hero shows the name), so keep it out of the keyboard and screen reader path there
          tabIndex={isHomePage ? -1 : undefined}
          aria-hidden={isHomePage || undefined}
          className={cn(
            "text-2xl font-display hover:opacity-70 transition-opacity uppercase",
            isHomePage ? "opacity-0 pointer-events-none" : "opacity-100"
          )}
        >
          Gene <span className="text-accent">Burke</span>
        </Link>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            {isHomePage ? (
              <Button
                variant="ghost"
                className="h-14 gap-3 rounded-none px-2 md:h-16 text-white hover:bg-white/10 hover:text-white [filter:drop-shadow(0_1px_6px_rgba(0,0,0,0.7))]"
              >
                <span className="hidden font-mono text-lg font-bold uppercase tracking-widest md:inline">Menu</span>
                <Menu className="size-10 stroke-[2] md:size-12" aria-hidden="true" />
                <span className="sr-only md:hidden">Open menu</span>
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="size-12 hover:bg-transparent focus:ring-0"
              >
                <Menu className="size-8 stroke-[1.5]" aria-hidden="true" />
                <span className="sr-only">Open menu</span>
              </Button>
            )}
          </SheetTrigger>
          <SheetContent side="right" showCloseButton={false} className="w-full sm:w-[400px] bg-background border-l border-border/10 p-0">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            {/* Scrolls if the screen is too short; m-auto centers it otherwise */}
            <div className="flex h-full overflow-y-auto px-12 py-8 md:py-12">
              <div className="my-auto">
                <ul className="space-y-4 md:space-y-8">
                  {navItems.map((item) => (
                    <li key={item.path}>
                      <Link 
                        href={pathFor(item.path)}
                        className={cn(
                          "block text-4xl md:text-5xl font-display transition-colors hover:text-accent uppercase",
                          location === item.path || location === `${item.path}/` ? "text-accent" : "text-foreground"
                        )}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              
                <div className="mt-12 md:mt-20 space-y-4">
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-widest">Connect</p>
                  <div className="flex gap-6">
                    <a href="https://www.instagram.com/genejburke" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">Instagram</a>
                    <a href="https://www.linkedin.com/in/genekeysburke/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">LinkedIn</a>
                    <a href="https://www.youtube.com/@genejburke" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">YouTube</a>
                  </div>
                </div>
              </div>
            </div>
            {/* Sits exactly where the hamburger is on each page, so keep the sizes and offsets in step with it */}
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  // The margin makes up for the desktop scrollbar, which is hidden while the menu is open
                  "absolute mr-[var(--removed-body-scroll-bar-size,0px)] rounded-none text-foreground hover:bg-transparent hover:text-accent",
                  isHomePage
                    ? "top-4 right-4 h-14 w-16 md:top-10 md:right-10 md:h-16 md:w-18"
                    : "top-4 right-6 size-12 sm:right-8 lg:right-16"
                )}
              >
                {/* The X glyph is narrower than the hamburger, so nudge it to share the same right edge */}
                <X
                  className={cn(
                    "translate-x-[8.33%]",
                    isHomePage ? "size-10 stroke-[2] md:size-12" : "size-8 stroke-[1.5]"
                  )}
                  aria-hidden="true"
                />
                <span className="sr-only">Close menu</span>
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
