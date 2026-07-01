import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import SearchOverlay from "@/components/SearchOverlay";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Tutorials from "@/pages/Tutorials";
import TutorialCategory from "@/pages/TutorialCategory";
import TutorialArticle from "@/pages/TutorialArticle";
import Projects from "@/pages/Projects";
import BigData from "@/pages/BigData";
import QuantAnalysis from "@/pages/QuantAnalysis";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <Navbar onSearchOpen={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/tutorials" component={Tutorials} />
        <Route path="/tutorials/:category">
          {(params) => <TutorialCategory category={params.category} />}
        </Route>
        <Route path="/tutorials/:category/:slug">
          {(params) => <TutorialArticle category={params.category} slug={params.slug} />}
        </Route>
        <Route path="/projects" component={Projects} />
        <Route path="/big-data" component={BigData} />
        <Route path="/quantitative" component={QuantAnalysis} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
