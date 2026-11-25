import { lazy, Suspense } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { PageSkeleton } from "./components/Skeleton";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";

// Every page except Home loads on demand, so the first screen is fast and the map library is
// only downloaded by visitors who open a map.
const named = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })));
const TemplePage = lazy(() => import("./pages/TemplePage"));
const TodayPage = lazy(() => import("./pages/TodayPage"));
const DarshanPage = lazy(() => import("./pages/DarshanPage"));
const SevasPage = lazy(() => import("./pages/SevasPage"));
const FestivalsPage = lazy(() => import("./pages/FestivalsPage"));
const TravelPage = lazy(() => import("./pages/TravelPage"));
const StayPage = lazy(() => import("./pages/StayPage"));
const FoodPage = lazy(() => import("./pages/FoodPage"));
const PlacesPage = lazy(() => import("./pages/PlacesPage"));
const NaturePage = lazy(() => import("./pages/NaturePage"));
const MapPage = lazy(() => import("./pages/MapPage"));
const PlanPage = lazy(() => import("./pages/PlanPage"));
const EssentialsPage = lazy(() => import("./pages/EssentialsPage"));
const SuggestPage = lazy(() => import("./pages/SuggestPage"));
const AboutPage = named(() => import("./pages/InfoPages"), "AboutPage");
const CreditsPage = named(() => import("./pages/InfoPages"), "CreditsPage");
const PrivacyPage = named(() => import("./pages/InfoPages"), "PrivacyPage");
const ContactPage = named(() => import("./pages/InfoPages"), "ContactPage");
const StatsPage = named(() => import("./pages/InfoPages"), "StatsPage");
const NotFoundPage = named(() => import("./pages/InfoPages"), "NotFoundPage");

const ROUTES = [
  ["today", TodayPage], ["temple", TemplePage], ["darshan", DarshanPage], ["sevas", SevasPage], ["festivals", FestivalsPage], ["travel", TravelPage],
  ["stay", StayPage], ["food", FoodPage], ["places", PlacesPage], ["nature", NaturePage], ["map", MapPage], ["plan", PlanPage],
  ["essentials", EssentialsPage], ["suggest", SuggestPage], ["about", AboutPage], ["credits", CreditsPage], ["privacy", PrivacyPage],
  ["contact", ContactPage], ["stats", StatsPage],
];

/**
 * A public, information-only guide: no accounts, no selling, no booking.
 * HashRouter keeps deep links working on any static host without server rewrites.
 */
export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <HashRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<HomePage />} />
              {ROUTES.map(([path, Page]) => (
                <Route key={path} path={path} element={<Suspense fallback={<PageSkeleton />}><Page /></Suspense>} />
              ))}
              <Route path="home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Suspense fallback={<PageSkeleton />}><NotFoundPage /></Suspense>} />
            </Route>
          </Routes>
        </HashRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
