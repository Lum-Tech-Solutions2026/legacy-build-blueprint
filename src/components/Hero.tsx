import { Button } from "@/components/ui/button";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-construction.jpg";
import QuoteForm from "@/components/QuoteForm";

const Hero = () => {
  return (
    <section className="relative min-h-[640px] lg:min-h-screen flex items-center overflow-hidden py-20 lg:py-0">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-construction-primary bg-[length:100%_auto] bg-top bg-no-repeat lg:bg-cover lg:bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-construction-primary/80 via-construction-primary/78 to-construction-primary/92 lg:bg-gradient-to-r lg:from-construction-primary/97 lg:via-construction-primary/95 lg:to-construction-primary/92"></div>
        <div className="absolute inset-0 bg-construction-primary/20 lg:bg-construction-primary/45"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left: messaging */}
          <div className="lg:col-span-3 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-poppins font-bold mb-8 leading-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
              Building Better Spaces.{" "}
              <span className="text-construction-gold-text">Growing Better Futures.</span>
            </h1>

            <p className="text-xl md:text-2xl font-open-sans mb-8 text-white max-w-2xl mx-auto lg:mx-0 leading-relaxed [text-shadow:0_2px_10px_rgba(0,0,0,0.85),0_1px_3px_rgba(0,0,0,0.9)]">
              At Lum Tech, we turn ambitious ideas into lasting homes, workplaces, and opportunities.
              From new builds and renovations to maintenance, our growing KwaZulu-Natal team delivers
              quality work with integrity — from quote to handover.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <Button
                asChild
                size="lg"
                className="bg-gradient-accent hover:opacity-90 text-accent-foreground font-poppins font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-gold-glow group w-full md:w-auto"
              >
                <Link to="/contact">
                  Request a Free Quote
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 border-white/60 text-white font-poppins font-semibold text-lg px-8 py-4 rounded-lg backdrop-blur-sm w-full md:w-auto"
              >
                <Link to="/portfolio">View Our Projects</Link>
              </Button>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="tel:+27634127228"
                className="flex items-center space-x-3 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Phone className="h-5 w-5" />
                <span className="font-poppins font-semibold">Call Us Today: +27 63 412 7228</span>
              </a>
              <a
                href="mailto:projects@lumtechsolutions.co.za"
                className="flex items-center space-x-3 bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
              >
                <Mail className="h-5 w-5" />
                <span className="font-poppins font-medium">projects@lumtechsolutions.co.za</span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-col md:flex-row items-center justify-center lg:justify-start space-y-4 md:space-y-0 md:space-x-8 text-gray-100 [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="font-open-sans">Over 10 Years of Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="font-open-sans">NHBRC Registered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="font-open-sans">Professional & Reliable Service</span>
              </div>
            </div>
          </div>

          {/* Right: Quick Quote card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md mx-auto">
              <h2 className="font-poppins font-bold text-2xl text-primary mb-1">Get a Free Quote</h2>
              <p className="text-gray-500 font-open-sans text-sm mb-5">
                Tell us about your project — we'll respond within 24 hours.
              </p>
              <QuoteForm source="hero_quick_quote" compact />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
