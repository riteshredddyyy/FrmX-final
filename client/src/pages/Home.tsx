import { HeroPremium } from "@/components/sections/HeroPremium";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { LiveMarketplace } from "@/components/sections/LiveMarketplace";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { FarmStatistics } from "@/components/sections/FarmStatistics";
import { Sustainability } from "@/components/sections/Sustainability";
import { RealTimeInsights } from "@/components/sections/RealTimeInsights";
import { UltraPremiumTestimonials } from "@/components/sections/UltraPremiumTestimonials";
import { UltraFinalCTA } from "@/components/sections/UltraFinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Premium Cinematic Hero with split-text and parallax */}
      <HeroPremium />

      {/* Feature Grid - Why Choose FrmX */}
      <FeatureGrid />

      {/* Live Marketplace with Real Product Images */}
      <LiveMarketplace />

      {/* How It Works - Three Step Process */}
      <HowItWorks />

      {/* Trust Badges - Why Thousands Trust FrmX */}
      <TrustBadges />

      {/* Farm Statistics - Growing Together */}
      <FarmStatistics />

      {/* Sustainability - Farming for Better Tomorrow */}
      <Sustainability />

      {/* Real-Time Market Insights Dashboard */}
      <RealTimeInsights />

      {/* Ultra-Premium Testimonials */}
      <UltraPremiumTestimonials />

      {/* Ultra Final CTA - Transform Your Business */}
      <UltraFinalCTA />

      {/* Footer */}
      <Footer />
    </div>
  );
}
