import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FAQSection, { FAQ_ITEMS } from "@/components/FAQSection";
import SEO from "@/components/SEO";

const FAQ = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Building & Construction FAQs"
        description="Find answers about Lum Tech Building Solutions services, building plans, BOQs, construction costs, timelines, NHBRC registration, and project areas."
        path="/faq"
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(faqSchema)}</script></Helmet>
      <Header />
      <main>
        <div className="bg-primary text-white py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <p className="text-construction-gold-text font-poppins font-semibold tracking-[0.16em] uppercase text-sm mb-3">Lum Tech Building Solutions</p>
            <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-4 text-balance">Frequently Asked Questions</h1>
            <p className="text-white/80 text-lg font-open-sans leading-relaxed">Helpful information to help you plan your construction project with clarity and confidence.</p>
          </div>
        </div>
        <FAQSection compact />
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
