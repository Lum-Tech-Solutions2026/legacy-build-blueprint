import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Credentials from "@/components/Credentials";
import About from "@/components/About";
import Compliance from "@/components/Compliance";
import FeaturedService from "@/components/FeaturedService";
import Services from "@/components/Services";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import BottomCTA from "@/components/BottomCTA";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Construction Planning & Building Services in Pietermaritzburg"
        description="Lum Tech provides residential construction, building plans, BOQs, project management, and turnkey building solutions across Pietermaritzburg and the KwaZulu-Natal Midlands."
        path="/"
      />
      <Header />
      <main>
        <Hero />
        <Credentials />
        <About />
        <Compliance />
        <FeaturedService />
        <Services />
        <FAQSection />
        <Testimonials />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
