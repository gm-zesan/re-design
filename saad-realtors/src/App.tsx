import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import SmoothScroll from "./motion/SmoothScroll";
import { PageCover } from "./motion/PageTransition";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import FaqPage from "./pages/FaqPage";
import ContactPage from "./pages/ContactPage";
import LegalPage from "./pages/LegalPage";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <SmoothScroll />
        <PageCover />
        <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-navy)]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:slug" element={<PropertyDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/terms" element={<LegalPage mode="terms" />} />
              <Route path="/privacy" element={<LegalPage mode="privacy" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
