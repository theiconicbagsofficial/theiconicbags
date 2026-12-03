import { HeroSlider } from "@/components/home/HeroSlider";
import {
  BestsellersSection,
  BrandStorySection,
  NewArrivalsSection,
  NewsletterSection,
  ShopByStyleSection,
} from "@/components/home/HomeSections";
import { getHeroBanners } from "@/lib/services/storefront";

export default function HomePage() {
  const banners = getHeroBanners();

  return (
    <>
      <HeroSlider banners={banners} />
      <ShopByStyleSection />
      <BestsellersSection />
      <BrandStorySection />
      <NewArrivalsSection />
      <NewsletterSection />
    </>
  );
}
