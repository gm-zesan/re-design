import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import SmoothScroll from "./motion/SmoothScroll";
import { PageCover } from "./motion/PageTransition";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import DestinationsPage from "./pages/DestinationsPage";
import TripPlansPage from "./pages/TripPlansPage";
import PackageDetailPage from "./pages/PackageDetailPage";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <SmoothScroll />
        <PageCover />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/trip-plans" element={<TripPlansPage />} />
          <Route path="/package/:slug" element={<PackageDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  );
}
