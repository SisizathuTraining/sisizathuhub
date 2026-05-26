import React from "react";
import FeaturedBlogs from "../components/homePage/FeaturedBlogs";
import HeroSection from "../components/homePage/HeroSection";
import TopCategories from "../components/homePage/TopCategories";
import ContactSection from "../components/homePage/ContactSection";
import TechSphere from "../components/TechSphere"; 
import PricingServices from "../components/homePage/PricingServices";
import TechMarquee from "../components/homePage/TechMarquee";
import SectionDivider from "../components/SectionDivider"; 
import HomeCategories from "../components/homePage/HomeCategories";
import SEO from "../components/seo";

const IndexPage = () => (
  <>
    <SEO title="Sisizathu Hub Solutions | Enterprise IT" />
    
    <HeroSection />
    
    {/* Trust Bar right under Hero */}
    <TechMarquee />
    
    <div className="container" style={{ marginTop: '5rem' }}>
      <TopCategories />
    </div>

    <div className="container">
      <HomeCategories />
    </div>

    {/* The TechSphere now acts as a stunning standalone 3D visual transition */}
    <div className="container" style={{ margin: '6rem auto' }}>
      <TechSphere />
    </div>

    <div className="container">
      <PricingServices />
    </div>

    <SectionDivider />

    <div className="container">
      <FeaturedBlogs />
    </div>

    <div className="container">
      <ContactSection />
    </div>
  </>
);

export default IndexPage;