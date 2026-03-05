import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import AudioPlayer from "./components/AudioPlayer";
import FloatingBlessings from "./components/FloatingBlessings";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SplashScreen from "./components/SplashScreen";
import { ReaderProvider } from "./context/ReaderContext";
import { SettingsProvider, useSettings } from "./context/SettingsContext";
import { ThemeProvider } from "./context/ThemeContext";
import BibleCharactersPage from "./pages/BibleCharactersPage";
import BookmarksPage from "./pages/BookmarksPage";
import PrayersPage from "./pages/PrayersPage";
import PropheciesPage from "./pages/PropheciesPage";
import ReaderPage from "./pages/ReaderPage";
import SearchPage from "./pages/SearchPage";
import SettingsPage from "./pages/SettingsPage";
import VerseOfTheDayPage from "./pages/VerseOfTheDayPage";

// Root layout
function RootLayoutInner() {
  const { settings } = useSettings();
  const [splashDone, setSplashDone] = useState(() => {
    // Only show splash once per session
    if (sessionStorage.getItem("splashShown")) return true;
    sessionStorage.setItem("splashShown", "1");
    return false;
  });

  return (
    <>
      {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
      <div
        className="min-h-screen flex flex-col bg-background text-foreground"
        style={{ visibility: splashDone ? "visible" : "hidden" }}
      >
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
      <Toaster richColors position="bottom-right" />
      {settings.chibisEnabled && <FloatingBlessings />}
      <AudioPlayer />
    </>
  );
}

function RootLayout() {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <ReaderProvider>
          <RootLayoutInner />
        </ReaderProvider>
      </SettingsProvider>
    </ThemeProvider>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const readerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: ReaderPage,
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: SearchPage,
});

const bookmarksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bookmarks",
  component: BookmarksPage,
});

const propheciesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/prophecies",
  component: PropheciesPage,
});

const prayersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/prayers",
  component: PrayersPage,
});

const votdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/verse-of-the-day",
  component: VerseOfTheDayPage,
});

const charactersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/characters",
  component: BibleCharactersPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsPage,
});

const routeTree = rootRoute.addChildren([
  readerRoute,
  searchRoute,
  bookmarksRoute,
  propheciesRoute,
  prayersRoute,
  votdRoute,
  charactersRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
