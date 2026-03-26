import { AppProvider } from "./context/AppContext";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { LiveDemoSection } from "./components/LiveDemoSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { BeforeAfterSection } from "./components/BeforeAfterSection";
import { GallerySection } from "./components/GallerySection";
import { PricingSection } from "./components/PricingSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FAQSection } from "./components/FAQSection";
import { PartnersSection } from "./components/PartnersSection";
import { BlogSection } from "./components/BlogSection";
import { CTASection } from "./components/CTASection";
import { NewsletterSection } from "./components/NewsletterSection";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background text-foreground antialiased transition-colors duration-300">
        <Header />
        <main>
          <HeroSection />
          <StatsSection />
          <LiveDemoSection />
          <HowItWorksSection />
          <BeforeAfterSection />
          <GallerySection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
          <PartnersSection />
          <BlogSection />
          <CTASection />
          <NewsletterSection />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </AppProvider>
  );
}
