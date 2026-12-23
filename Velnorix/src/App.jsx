import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Recruitment from "./pages/Recruitment";
import Security from "./pages/Security";
import Shop from "./pages/Shop";
import CartDrawer from "./components/shop/CartDrawer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Temporary placeholder for pages not built yet
function ComingSoon({ title }) {
  return (
    <section className="flex min-h-screen items-center justify-center bg-linear-to-br from-navy to-navy-dark px-6 text-center">
      <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
        {title} <span className="text-gold">- Coming Soon</span>
      </h1>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/security" element={<Security />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:slug" element={<JobDetail />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </>
  );
}
