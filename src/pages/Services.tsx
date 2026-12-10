import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Home, Building, Hammer, Shield, Palette, Ruler, ArrowRight, ClipboardList, Briefcase, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const Services = () => {
  const services = [
    {
      icon: <Home className="h-16 w-16 text-accent" />,
      slug: "residential-construction",
      title: "Residential Construction",
      description: "New homes built to your specifications with expert craftsmanship and attention to detail. From foundation to finish, we create the home of your dreams.",
      features: [
        "Custom home design and planning",
        "Foundation and structural work", 
        "Electrical and plumbing installation",
        "Roofing and exterior finishing",
        "Interior finishing and painting",
        "Landscaping and final touches"
      ],
      process: "We start with a detailed consultation to understand your vision, then provide comprehensive planning, obtain necessary permits, and execute the build with regular progress updates."
    },
    {
      icon: <Building className="h-16 w-16 text-accent" />,
      slug: "precast-construction",
      title: "Precast Homes & Rental Units",
      description: "Practical precast building solutions for homes, backyard rental units, and repeatable small developments. We focus on the complete system: design coordination, foundations, connections, drainage, services, finishes, and handover.",
      features: [
        "Precast home and rental-unit feasibility planning",
        "Repeatable layouts and practical space planning",
        "Foundation, slab, panel, and roof-interface coordination",
        "Drainage, damp-proofing, and weather-detail planning",
        "Electrical and plumbing route coordination",
        "BOQs, construction supervision, and quality checks"
      ],
      process: "We begin with the site, access, services, unit brief, and intended use. We then coordinate the required drawings and professionals, define the scope and BOQ, and manage the installation and finishing sequence through inspection and handover.",
      detailPath: "/services/precast-construction"
    },
    {
      icon: <Building className="h-16 w-16 text-accent" />,
      slug: "commercial-construction",
      title: "Commercial Construction",
      description: "Offices, shops, and industrial spaces designed for functionality and durability. We understand the unique requirements of commercial projects.",
      features: [
        "Office buildings and complexes",
        "Retail stores and shopping centers",
        "Industrial and warehouse facilities", 
        "Restaurant and hospitality spaces",
        "Medical and educational facilities",
        "Commercial renovations and fit-outs"
      ],
      process: "Commercial projects require specialized expertise. We handle all aspects from planning and permits to completion, ensuring minimal disruption to your business operations."
    },
    {
      icon: <Hammer className="h-16 w-16 text-accent" />,
      slug: "home-renovations-extensions",
      title: "Home Renovations & Extensions",
      description: "Transform your existing property with our comprehensive renovation services. Breathe new life into your space while adding value to your home.",
      features: [
        "Home extensions",
        "Kitchen renovations",
        "Bathroom renovations",
        "Interior & exterior upgrades",
        "Ceiling & drywall installation",
        "Tiling & flooring",
        "Painting & decorative finishes",
        "Roofing repairs & replacement",
        "Structural alterations",
        "Complete home makeovers"
      ],
      process: "Renovations require careful planning to minimize disruption. We work around your schedule, provide temporary solutions when needed, and ensure your home remains livable throughout the process."
    },
    {
      icon: <Shield className="h-16 w-16 text-accent" />,
      slug: "roofing-waterproofing",
      title: "Roofing & Waterproofing",
      description: "Long-lasting protection from the elements with professional roofing solutions. Quality materials and expert installation ensure years of reliable protection.",
      features: [
        "New roof installations",
        "Roof repairs and maintenance",
        "Waterproofing systems",
        "Gutter installation and repair",
        "Insulation services",
        "Emergency roof repairs"
      ],
      process: "Roofing projects begin with a thorough inspection and assessment. We provide detailed quotes, use only quality materials, and ensure proper installation for maximum longevity."
    },
    {
      icon: <Palette className="h-16 w-16 text-accent" />,
      slug: "tiling-painting",
      title: "Tiling & Painting",
      description: "High-quality finishes for interiors and exteriors that enhance your property's appeal. Professional application ensures lasting beauty and durability.",
      features: [
        "Interior and exterior painting",
        "Ceramic and porcelain tile installation",
        "Natural stone work",
        "Decorative finishes and textures",
        "Floor preparation and leveling",
        "Protective coatings and sealers"
      ],
      process: "Finishing work requires precision and attention to detail. We prepare surfaces properly, use premium materials, and apply techniques that ensure professional, long-lasting results."
    },
    {
      icon: <Ruler className="h-16 w-16 text-accent" />,
      slug: "custom-interior-exterior-design",
      title: "Custom Interior & Exterior Design",
      description: "Tailored design solutions that reflect your personal style and preferences. From concept to completion, we bring your vision to life.",
      features: [
        "Design consultation and planning",
        "3D visualization and renderings",
        "Material and color selection",
        "Space planning and optimization",
        "Custom millwork and cabinetry",
        "Project coordination and management"
      ],
      process: "Design projects start with understanding your lifestyle and preferences. We create detailed plans, provide visualizations, and coordinate all trades to ensure seamless execution."
    },
    {
      slug: "project-management",
      icon: <ClipboardList className="h-16 w-16 text-accent" />,
      title: "Project Management",
      description: "End-to-end oversight of your build from planning through handover. Whether you need full project management or support for a specific phase, we keep every trade, timeline, and budget on track.",
      features: [
        "Project planning and scheduling",
        "Budget management and cost control",
        "Subcontractor and supplier coordination",
        "Regular progress reporting",
        "Quality control inspections",
        "Permit and compliance management"
      ],
      process: "We assign a dedicated project manager who oversees every phase of your build, coordinating trades, tracking budgets against plan, and keeping you updated with regular progress reports so there are no surprises."
    },
    {
      icon: <Briefcase className="h-16 w-16 text-accent" />,
      slug: "turnkey-project-solutions",
      title: "Turnkey Project Solutions",
      description: "A complete, coordinated solution for clients who want one accountable team from the first conversation through to final handover. We connect planning, procurement, construction, quality control, and completion into one clear delivery process.",
      features: [
        "Initial consultation and project briefing",
        "Scope definition and construction planning",
        "Design and professional-team coordination",
        "Material procurement and supplier coordination",
        "Construction, supervision, and quality control",
        "Programme, budget, and progress management",
        "Practical completion and snag-list close-out",
        "Handover documentation and client orientation"
      ],
      process: "We begin by confirming your requirements, budget, priorities, and project scope. From there, we coordinate the required planning and professionals, manage the build and supply chain, communicate progress clearly, and guide the project through inspections, completion, and handover."
    },
    {
      icon: <FileText className="h-16 w-16 text-accent" />,
      slug: "architectural-drawings-boq",
      title: "Architectural Drawings & Bills of Quantities (BOQ)",
      description: "Clear project documentation that helps you understand what will be built, how it will be measured, and what it is likely to cost. We assist with practical design documentation and detailed quantities for informed decisions, accurate quoting, and better cost control.",
      features: [
        "Client brief, site information, and requirements review",
        "Concept layouts and space-planning support",
        "Floor plans, elevations, sections, and detail coordination",
        "Building work descriptions and scope documentation",
        "Measured quantities for materials and labour",
        "Bills of Quantities prepared for transparent pricing",
        "Tender and contractor comparison support",
        "Coordination with registered professionals where required"
      ],
      process: "We first document your brief and confirm the available site and project information. The drawing and scope package is then developed for review, quantities are measured against the agreed documentation, and the BOQ is refined to support comparable quotations and responsible project budgeting. Statutory submissions and professional sign-off are coordinated with the appropriate registered professionals where applicable."
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Construction Services in Pietermaritzburg & KZN"
        description="Lum Tech provides residential and commercial construction, turnkey project solutions, renovations, architectural drawings, BOQs, and project management across Pietermaritzburg and KwaZulu-Natal."
        path="/services"
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6 text-balance">
                Our Services
              </h1>
              <div className="w-24 h-1 bg-construction-blue mx-auto mb-8"></div>
              <p className="text-xl font-open-sans text-gray-200 leading-relaxed">
                Comprehensive construction and renovation solutions tailored to your needs. 
                Quality workmanship and professional service on every project.
              </p>
            </div>
          </div>
        </section>

        {/* Services Detail */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto space-y-20">
              {services.map((service, index) => (
                <div key={index} id={service.slug} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center scroll-mt-24 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <div className="flex items-center space-x-4">
                      {service.icon}
                      <h2 className="text-2xl sm:text-3xl font-poppins font-bold text-primary text-balance">
                        {service.title}
                      </h2>
                    </div>
                    
                    <p className="font-open-sans text-gray-600 leading-relaxed text-lg">
                      {service.description}
                    </p>

                    <div>
                      <h3 className="text-xl font-poppins font-semibold text-primary mb-4">What We Include:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-2">
                            <ArrowRight className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                            <span className="font-open-sans text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-construction-light p-6 rounded-lg">
                      <h4 className="text-lg font-poppins font-semibold text-primary mb-2">Our Process:</h4>
                      <p className="font-open-sans text-gray-600">{service.process}</p>
                    </div>

                    <Button asChild className="bg-accent hover:bg-accent/90 text-white font-poppins font-semibold">
                      <Link to={service.detailPath ?? `/contact?service=${encodeURIComponent(service.title)}`}>
                        {service.detailPath ? "Explore Precast Solutions" : `Get Quote for ${service.title}`}
                      </Link>
                    </Button>
                  </div>

                  {/* Image Placeholder */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="bg-construction-light rounded-lg p-12 text-center">
                      <div className="flex justify-center mb-4">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-poppins font-bold text-primary mb-2">
                        {service.title}
                      </h3>
                      <p className="font-open-sans text-gray-600">
                        Professional {service.title.toLowerCase()} services
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold mb-6 text-balance">
                Ready to Start Your Project?
              </h2>
          <div className="w-24 h-1 bg-construction-blue mx-auto mb-8"></div>
              <p className="text-xl font-open-sans text-gray-200 mb-8 leading-relaxed">
                Get in touch with our expert team today for a free consultation and detailed quote. 
                We're here to turn your vision into reality with professional service and quality workmanship.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-poppins font-bold px-8 py-4 text-lg">
                  <Link to="/contact">Request Free Consultation</Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-poppins font-semibold px-8 py-4 text-lg">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
