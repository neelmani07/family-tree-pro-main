import { Link, NavLink as RouterNav, useNavigate } from "react-router-dom";
import { Moon, Sun, TreePine, Search, LogIn, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { useTheme } from "@/store/theme";
import { useAuth } from "@/store/auth";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/public-home", label: "Home" },
  { to: "/legend", label: "Legend" },
  { to: "/gallery", label: "Pictures" },
  { to: "/updates", label: "Updates" },
  { to: "/search", label: "Search" },
  { to: "/tree/1", label: "Tree" },
];

export const Navbar = () => {
  const { theme, toggle, init } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { init(); }, [init]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/public-home" className="flex items-center gap-2.5 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-hero shadow-glow">
            <TreePine className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-tight">Jamsi's Lineage Tree</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Private Family Archive</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <RouterNav
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "text-foreground bg-secondary" : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {l.label}
            </RouterNav>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          {isAuthenticated ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/admin/dashboard")} className="hidden sm:inline-flex">
                <LayoutDashboard className="h-4 w-4 mr-2" /> Dashboard
              </Button>
              <Button variant="outline" size="sm" onClick={() => { logout(); navigate("/public-home"); }}>
                <LogOut className="h-4 w-4 sm:mr-2" /> <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={() => navigate("/admin/login")} className="hidden sm:inline-flex">
              <LogIn className="h-4 w-4 mr-2" /> Admin
            </Button>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border overflow-hidden"
          >
            <div className="container py-3 flex flex-col gap-1">
              {links.map((l) => (
                <RouterNav
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium ${isActive ? "bg-secondary" : "text-muted-foreground"}`
                  }
                >
                  {l.label}
                </RouterNav>
              ))}
              <RouterNav
                to="/admin/login"
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground"
              >
                <Search className="inline h-4 w-4 mr-2" /> Admin Login
              </RouterNav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
