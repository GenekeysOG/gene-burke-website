import { useEffect } from "react";
import { useLocation } from "wouter";
import { pages } from "@shared/pages";

/** Keeps the browser tab's title in step with the page being viewed. */
export default function PageTitle() {
  const [location] = useLocation();

  useEffect(() => {
    const path = location.replace(/\/$/, "");
    const page = pages.find(p => p.path === path);
    if (page) document.title = page.title;
  }, [location]);

  return null;
}
