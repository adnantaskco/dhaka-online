import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CategoryStrip } from "@/components/CategoryStrip";
import { MensStylesSection } from "@/components/MensStylesSection";
import { WeddingOccasionSection } from "@/components/WeddingOccasionSection";
import { HomeLivingSection } from "@/components/HomeLivingSection";
import { ShoesAccessoriesSection } from "@/components/ShoesAccessoriesSection";
import { CosmeticsSection } from "@/components/CosmeticsSection";
import { ElectronicsSection } from "@/components/ElectronicsSection";
import { DiscoverMoreSection } from "@/components/DiscoverMoreSection";
import { FeatureSection } from "@/components/FeatureSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { FlashDealsSection } from "@/components/FlashDealsSection";
import { BridalSpotlightSection } from "@/components/BridalSpotlightSection";
import { DualSpotlightsSection } from "@/components/DualSpotlightsSection";
import { JustForYouSection } from "@/components/JustForYouSection";
import { ProductTabsSection } from "@/components/ProductTabsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#141416]">
      {/* 1. Navbar */}
      <Header />

      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Categories Strip */}
      <CategoryStrip />

      {/* Store features */}
      {/* <FeatureSection /> */}

      <FlashDealsSection />
      

      {/* 4. Men's Styles */}
      <MensStylesSection />

      {/* Featured Products */}
      <FeaturedProductsSection />

      {/* 5. Wedding & Occasion */}
      <WeddingOccasionSection />

      {/* 6. Home & Living */}
      <HomeLivingSection />

      {/* Product tabs */}
      <ProductTabsSection />

      {/* 7. Shoes & Accessories */}
      <ShoesAccessoriesSection />

      {/* 8. Cosmetics */}
      <CosmeticsSection />

      {/* 9. Electronics */}
      <ElectronicsSection />

      {/* 10. Discover More */}
      <DiscoverMoreSection />

      {/* 11. Flash Deals */}
      
      <JustForYouSection />
      {/* 12. Bridal & Events Spotlight */}
      <BridalSpotlightSection />

      {/* 13. Lighting & Evening Banners */}
      <DualSpotlightsSection />

      {/* 14. Just For You */}
      

      {/* 15. Customer Reviews */}
      <ReviewsSection />

      {/* 16. Newsletter */}
      <NewsletterSection />

      {/* 17. Footer */}
      <Footer />
    </div>
  );
}
