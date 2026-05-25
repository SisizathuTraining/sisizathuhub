import React from "react";
import FeaturedBlogs from "../components/homePage/FeaturedBlogs";
import HeroSection from "../components/homePage/HeroSection";
import TopCategories from "../components/homePage/TopCategories";
import ContactSection from "../components/homePage/ContactSection";
import TechSphere from "../components/TechSphere"; 
import PricingServices from "../components/homePage/PricingServices";
import TechMarquee from "../components/homePage/TechMarquee";
import SectionDivider from "../components/SectionDivider"; 
import SEO from "../components/seo";

const IndexPage = () => (
  <>
    <SEO title="Sisizathu Hub Solutions | Enterprise IT" />
    
    <HeroSection />
    
    {/* Infinite Scrolling Tech Stack to build immediate trust */}
    <TechMarquee />
    
    <div className="container" style={{ marginTop: '8rem' }}>
      <TechSphere />
    </div>

    <div className="container" style={{ marginTop: '5rem' }}>
      <TopCategories />
    </div>

    <div className="container">
      <PricingServices />
    </div>

    {/* Using just one strategic divider to separate "Sales" from "Content" */}
    <SectionDivider />

    <div className="container">
      <FeaturedBlogs />
    </div>

    <div className="container">
      <ContactSection />
    </div>

     <SectionDivider />

    <div className="container">
      <TechSphere />
    </div>
  </>
);

export default IndexPage;