import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Bio from "./pages/Bio";
import Releases from "./pages/Releases";
import Projects from "./pages/Projects";
import Schedule from "./pages/Schedule";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import LookUpRadio from "./pages/LookUpRadio";
import ClearProject from "./pages/ClearProject";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageTitle from "./components/PageTitle";
import AnalyticsTracker from "./components/AnalyticsTracker";
import { basePath } from "@/lib/basePath";

function AppRouter() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/bio"} component={Bio} />
      <Route path={"/releases"} component={Releases} />
      <Route path={"/projects"} component={Projects} />
      <Route path={"/schedule"} component={Schedule} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/blog/:slug"} component={BlogPost} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/projects/look-up-radio"} component={LookUpRadio} />
      <Route path={"/projects/clear"} component={ClearProject} />
      
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <Toaster />
          <ScrollToTop />
          <Navigation />
          <Router base={basePath}>
            {/* Before AnalyticsTracker, which reports the title */}
            <PageTitle />
            <AnalyticsTracker />
            <AppRouter />
          </Router>
          <Footer />
          <div className="grain-overlay" />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
