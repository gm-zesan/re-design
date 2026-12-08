import { BrowserRouter, Route, Routes } from "react-router-dom";
import SmoothScroll from "./motion/SmoothScroll";
import { PageCover } from "./motion/PageTransition";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import AboutPage from "./pages/AboutPage";
import AreasPage from "./pages/AreasPage";
import FairPage from "./pages/FairPage";
import HomeLoanPage from "./pages/HomeLoanPage";
import ListPropertyPage from "./pages/ListPropertyPage";
import ContactPage from "./pages/ContactPage";
import CareerPage from "./pages/CareerPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import LegalPage from "./pages/LegalPage";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <PageCover />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-ink focus:text-ground focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <Navbar />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertiesPage mode="all" />} />
          <Route
            path="/new-projects"
            element={<PropertiesPage mode="new-projects" />}
          />
          <Route path="/properties/:id" element={<PropertyDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/areas" element={<AreasPage />} />
          <Route path="/fair" element={<FairPage />} />
          <Route path="/home-loan" element={<HomeLoanPage />} />
          <Route path="/list-property" element={<ListPropertyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route
            path="/privacy-policy"
            element={<LegalPage kind="privacy" />}
          />
          <Route path="/cookie-policy" element={<LegalPage kind="cookie" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}
