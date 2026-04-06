import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CMSProvider, useCMS } from "./contexts/CMSContext";
import { AdminSidebar } from "./components/AdminSidebar";
import { Edit3 } from "lucide-react";
import { Button } from "./components/ui/button";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

// Pages
import Home from "./pages/Home";
import Clases from "./pages/Clases";
import Masterclasses from "./pages/Masterclasses";
import MasterclassDetail from "./pages/MasterclassDetail";
import SurfCamps from "./pages/SurfCamps";
import SurfCampDetail from "./pages/SurfCampDetail";
import Retreats from "./pages/Retreats";
import RetreatDetail from "./pages/RetreatDetail";
import Nosotros from "./pages/Nosotros";
import AdminLogin from "./pages/AdminLogin";

// Scroll to top on route change
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/clases" component={Clases} />
        <Route path="/masterclasses" component={Masterclasses} />
        <Route path="/masterclasses/:slug" component={MasterclassDetail} />
        <Route path="/surf-camps" component={SurfCamps} />
        <Route path="/surf-camps/:slug" component={SurfCampDetail} />
        <Route path="/retreats" component={Retreats} />
        <Route path="/retreats/:slug" component={RetreatDetail} />
        <Route path="/nosotros" component={Nosotros} />
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function CMSWrapper({ children }: { children: React.ReactNode }) {
  const { isAdminMode, isAuthenticated, setAdminMode } = useCMS();
  
  return (
    <>
      {isAuthenticated && <AdminSidebar />}
      
      {/* Floating Trigger - Middle Left (Only if not already open) */}
      {isAuthenticated && !isAdminMode && (
        <div className="fixed left-0 top-1/2 -translate-y-1/2 z-[99]">
          <Button
            size="icon"
            onClick={() => setAdminMode(true)}
            className={cn(
              "rounded-l-none rounded-r-xl w-8 h-12 bg-white text-coral border-y border-r border-slate-200 shadow-xl hover:w-14 transition-all duration-300 flex items-center justify-center group overflow-hidden"
            )}
          >
            <Edit3 className="w-5 h-5 shrink-0" />
            <span className="text-[10px] uppercase font-bold opacity-0 group-hover:opacity-100 transition-opacity ml-1 whitespace-nowrap">Abrir</span>
          </Button>
        </div>
      )}

      <div className={cn(
        "transition-all duration-300 min-h-screen",
        (isAdminMode && isAuthenticated) ? "pl-80" : "pl-0"
      )}>
        {children}
      </div>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <CMSProvider>
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <Toaster />
            <CMSWrapper>
              <Router />
            </CMSWrapper>
          </TooltipProvider>
        </ThemeProvider>
      </CMSProvider>
    </ErrorBoundary>
  );
}

export default App;
