/**
 * Titles and descriptions for the site's pages (blog posts carry their own).
 * The build writes an HTML file for each one (see vite.config.ts), so a new
 * page needs an entry here for search engines and link previews to find it.
 */
export type SitePage = { path: string; title: string; description: string };

export const pages: SitePage[] = [
  {
    path: "/bio",
    title: "Bio | Gene Burke",
    description:
      "Gene Burke is a pianist, vocalist, songwriter, arranger, and director rooted in gospel and jazz and shaped by choral tradition.",
  },
  {
    path: "/releases",
    title: "Releases | Gene Burke",
    description:
      "Listen to music by Gene Burke, including Believe In Me, Just In Case, Be Ye Strong, and songs written for The CLEAR Project.",
  },
  {
    path: "/projects",
    title: "Projects | Gene Burke",
    description:
      "Gene Burke's work with Master Key Music Group, The CLEAR Project at Villanova University, and Look Up Radio.",
  },
  {
    path: "/projects/clear",
    title: "The CLEAR Project | Gene Burke",
    description:
      "Children's Liturgy, Ecology, and Renewal: a Lilly Endowment-funded collaboration with Villanova University.",
  },
  {
    path: "/projects/look-up-radio",
    title: "The Legacy of Look Up Radio | Gene Burke",
    description:
      "The story of Look Up Radio, a Stellar Award-nominated internet radio station and digital sanctuary for Christian listeners.",
  },
  {
    path: "/schedule",
    title: "Schedule | Gene Burke",
    description:
      "Upcoming dates and locations where Gene Burke will be serving in ministry.",
  },
  {
    path: "/blog",
    title: "Blog | Gene Burke",
    description: "Writings, articles, and devotions by Gene Burke.",
  },
  {
    path: "/contact",
    title: "Contact | Gene Burke",
    description:
      "Get in touch with Gene Burke for collaborations, music education inquiries, or ongoing connection.",
  },
];
