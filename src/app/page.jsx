import ContactForm from "@/compunents/ContactForm/ContactForm";
import HomeHeroSection from "@/compunents/HomeHeroSection/HomeHeroSection";
import HomeOurTopRecipes from "@/compunents/HomeOurTopRecipes/HomeOurTopRecipes";
import HomeTopChefs from "@/compunents/HomeTopChefs/HomeTopChefs";
import { Suspense } from "react";
import Loading from "@/app/loading"

export default function Home() {
  return (
    <>
      <HomeHeroSection/>
      <Suspense fallback={<Loading/>}><HomeOurTopRecipes /></Suspense>
      <HomeTopChefs/>
      <ContactForm/>
      
    </>
  );
}
