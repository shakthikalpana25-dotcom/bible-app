import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Bookmark,
  Moon,
  ScrollText,
  Search,
  Settings,
  Sparkles,
  Star,
  Sun,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import BlessingPopup from "../components/BlessingPopup";
import { useTheme } from "../context/ThemeContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const [blessingOpen, setBlessingOpen] = useState(false);

  // Auto-show once per session (after splash)
  useEffect(() => {
    if (!sessionStorage.getItem("blessingShown")) {
      sessionStorage.setItem("blessingShown", "1");
      const t = setTimeout(() => setBlessingOpen(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      {/* Top gold ornate line */}
      <div
        style={{
          height: 2,
          background:
            "linear-gradient(to right, transparent, oklch(var(--primary)), oklch(var(--primary) / 0.5), oklch(var(--primary)), transparent)",
        }}
      />
      <div className="flex h-14 items-center px-3 gap-2 overflow-x-auto">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-2 flex-shrink-0">
          <BookOpen className="h-5 w-5 text-primary" strokeWidth={1.5} />
          <span className="font-display font-semibold text-base tracking-tight text-foreground whitespace-nowrap">
            Holy Bible
          </span>
        </div>

        {/* Nav */}
        <nav className="flex items-center gap-0.5 flex-shrink-0">
          <Link to="/" data-ocid="nav.reader.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                <BookOpen className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden md:inline">Reader</span>
              </Button>
            )}
          </Link>
          <Link to="/search" data-ocid="nav.search.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                <Search className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden md:inline">Search</span>
              </Button>
            )}
          </Link>
          <Link to="/bookmarks" data-ocid="nav.bookmarks.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                <Bookmark className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden md:inline">Bookmarks</span>
              </Button>
            )}
          </Link>
          <Link to="/prophecies" data-ocid="nav.prophecies.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                <ScrollText className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden lg:inline">Prophecies</span>
              </Button>
            )}
          </Link>
          <Link to="/prayers" data-ocid="nav.prayers.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                {/* Hands praying icon — custom SVG */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className="flex-shrink-0"
                >
                  <path d="M12 2 L12 18" />
                  <path d="M6 8 L12 2 L18 8" />
                  <path d="M8 22 L12 18 L16 22" />
                </svg>
                <span className="hidden lg:inline">Prayers</span>
              </Button>
            )}
          </Link>
          <Link to="/verse-of-the-day" data-ocid="nav.votd.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                <Star className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden xl:inline">Verse of Day</span>
                <span className="hidden lg:inline xl:hidden">VOTD</span>
              </Button>
            )}
          </Link>
          <Link to="/characters" data-ocid="nav.characters.link">
            {({ isActive }) => (
              <Button
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="gap-1.5 font-body text-xs px-2 h-8"
              >
                <Users className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden xl:inline">Characters</span>
              </Button>
            )}
          </Link>
        </nav>

        {/* Blessing button */}
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 font-body text-xs px-2 h-8 flex-shrink-0"
          style={{ color: "oklch(var(--primary))" }}
          onClick={() => setBlessingOpen(true)}
          data-ocid="blessing.open.button"
        >
          <Sparkles className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="hidden xl:inline">Blessing</span>
        </Button>

        {/* Spacer */}
        <div className="flex-1 min-w-0" />

        {/* Auth */}
        {isLoggedIn ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={clear}
            className="font-body text-xs text-muted-foreground flex-shrink-0 px-2 h-8"
            data-ocid="auth.logout_button"
          >
            Sign Out
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={login}
            disabled={isLoggingIn}
            className="font-body text-xs flex-shrink-0 px-2 h-8"
            data-ocid="auth.login_button"
          >
            {isLoggingIn ? "…" : "Sign In"}
          </Button>
        )}

        {/* Settings link -- always visible */}
        <Link
          to="/settings"
          data-ocid="nav.settings.link"
          className="flex-shrink-0"
        >
          {({ isActive }) => (
            <Button
              variant={isActive ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              aria-label="Settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
          )}
        </Link>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="h-8 w-8 text-muted-foreground hover:text-foreground flex-shrink-0"
          aria-label="Toggle theme"
          data-ocid="nav.dark_mode.toggle"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>
      </div>

      <BlessingPopup
        open={blessingOpen}
        onClose={() => setBlessingOpen(false)}
      />
    </header>
  );
}
