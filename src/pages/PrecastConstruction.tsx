import { Link } from "react-router-dom";
import { ArrowRight, Building2, CheckCircle2, ClipboardCheck, Droplets, Home, MessageCircle, Ruler, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import heroImage from "@/assets/hero-construction.jpg";

const principles = [
  { icon: Ruler, title: "Design for repetition", text: "Rental-unit layouts work best when rooms, wet areas, openings, and service routes are planned in a repeatable system. This can reduce avoidable waste and make future maintenance more consistent." },
  { icon: ShieldCheck, title: "Structure before finishes", text: "A durable precast solution depends on the correct foundation, panel support, connections, reinforcement, roof interface, and weather detailing—not only on the appearance of the finished walls." },
  { icon: Droplets, title: "Control water at every joint", text: "Ground falls, damp-proofing, roof overhangs, flashings, sealants, and drainage must be coordinated. Water management is one of the most important practical details in long-term building performance." },
  { icon: Wrench, title: "Coordinate services early", text: "Electrical conduits, plumbing routes, windows, doors, kitchens, bathrooms, and geyser positions should be coordinated before panels and finishes are installed to limit cutting, patching, and rework." },
];

const practicalStages = [
  "Confirm the site, access, levels, soil information, service connections, and intended number of units.",
  "Develop a practical brief for unit size, bedroom and bathroom layout, kitchen position, finishes, security, and future maintenance.",
  "Coordinate drawings, structural requirements, panel dimensions, openings, connections, roof design, and building-services routes.",
  "Prepare a measurable scope and BOQ so panels, foundations, labour, transport, lifting, finishes, drainage, and external works are visible in the budget.",
  "Prepare the site, set out accurately, construct the foundation and slab, and confirm levels before installation begins.",
  "Install panels and connections under controlled supervision, then complete the roof, waterproofing, services, internal finishes, and external drainage.",
  "Inspect the work, close snags, test services, complete handover information, and provide a practical maintenance plan.",
];

const idealFor = [
  "Backyard rental units and additional family accommodation",
  "Small rental-unit developments with repeated layouts",
  "Starter homes and cost-conscious residential builds",
  "Extensions or phased accommodation projects",
  "Clients who want an organised, measurable construction process",
  "Property owners planning for durability and straightforward maintenance",
];

const PrecastConstruction = () => (
  <div className="min-h-screen">
    <SEO
      title="Precast Homes & Rental Units in Pietermaritzburg"
      description="Plan durable precast homes and rental units with Lum Tech Building Solutions. We coordinate practical layouts, foundations, drainage, services, BOQs, construction, and project management across Pietermaritzburg and the KZN Midlands."
      path="/services/precast-construction"
    />
    <Header />
    <main>
      <section className="relative overflow-hidden bg-primary text-white py-20 md:py-28">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="text-construction-gold-text font-poppins font-semibold tracking-[0.14em] uppercase text-sm mb-4">Dedicated construction service</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-poppins font-bold leading-tight mb-6 text-balance">Precast Homes & Rental Units Built With Better Planning</h1>
            <p className="text-lg md:text-xl text-white/85 font-open-sans leading-relaxed max-w-3xl mb-8">A precast building is more than a fast wall system. It is a coordinated solution that must bring together sound design, foundations, connections, weather protection, services, finishes, and long-term maintenance.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-poppins font-bold px-7 py-6 text-base"><Link to="/contact?service=Precast%20Homes%20%26%20Rental%20Units">Plan My Precast Project <ArrowRight className="ml-2 h-5 w-5" /></Link></Button>
              <Button asChild variant="outline" className="border-white/70 text-white hover:bg-white hover:text-primary font-poppins font-semibold px-7 py-6 text-base"><a href="https://wa.me/27634127228" target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-5 w-5" />Discuss on WhatsApp</a></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-accent font-poppins font-semibold tracking-[0.14em] uppercase text-sm mb-3">The right system for the right project</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold text-primary mb-5 text-balance">What makes a precast project work?</h2>
            <p className="text-lg text-gray-600 font-open-sans leading-relaxed">Precast construction can offer repeatability, controlled production, and efficient installation. Those benefits are only realised when the design and site work are properly coordinated from the beginning.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {principles.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-xl border border-border bg-construction-light p-6"><div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-5"><Icon className="h-6 w-6" /></div><h3 className="font-poppins font-bold text-primary text-lg mb-2">{title}</h3><p className="font-open-sans text-gray-600 leading-relaxed text-sm">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-construction-light">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl">
          <div>
            <p className="text-accent font-poppins font-semibold tracking-[0.14em] uppercase text-sm mb-3">For owners and developers</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold text-primary mb-5 text-balance">Precast solutions for rental income and family living</h2>
            <p className="text-gray-600 font-open-sans leading-relaxed text-lg mb-6">Whether you are adding one backyard unit or planning several repeatable units, the project should be treated as a complete property investment. Layout, privacy, security, parking, refuse, water, electricity, drainage, access, and maintenance all affect the finished result.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{idealFor.map((item) => <div key={item} className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" /><span className="font-open-sans text-gray-700">{item}</span></div>)}</div>
          </div>
          <div className="bg-primary text-white rounded-2xl p-7 md:p-9 shadow-xl">
            <div className="flex items-center gap-3 mb-5"><Home className="h-8 w-8 text-construction-gold-text" /><h3 className="font-poppins font-bold text-2xl">A practical feasibility conversation</h3></div>
            <p className="font-open-sans text-white/80 leading-relaxed mb-6">Before committing to materials or a unit count, we help you think through the site constraints and the build sequence. A good early decision can prevent expensive changes once foundations, panels, and services are underway.</p>
            <ul className="space-y-3 font-open-sans text-white/85">{["How many units can the site realistically support?", "Where will water, sewer, stormwater, and electricity run?", "Can materials and lifting equipment access the site?", "Which approvals, professionals, and inspections are required?", "What level of finish and maintenance standard is appropriate?"] .map((item) => <li key={item} className="flex gap-3"><span className="text-construction-gold-text font-bold">✓</span>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12"><p className="text-accent font-poppins font-semibold tracking-[0.14em] uppercase text-sm mb-3">From brief to handover</p><h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold text-primary mb-4 text-balance">Our practical precast project sequence</h2><p className="text-gray-600 font-open-sans text-lg">The exact sequence depends on the site and system selected, but these are the control points we expect to manage.</p></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{practicalStages.map((stage, index) => <div key={stage} className="flex gap-4 rounded-xl border border-border p-5"><div className="h-9 w-9 rounded-full bg-primary text-white flex items-center justify-center font-poppins font-bold shrink-0">{index + 1}</div><p className="font-open-sans text-gray-700 leading-relaxed">{stage}</p></div>)}</div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-construction-light">
        <div className="container mx-auto px-4 max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div><div className="flex items-center gap-3 mb-4"><ClipboardCheck className="h-7 w-7 text-accent" /><h2 className="text-2xl font-poppins font-bold text-primary text-balance">What we can coordinate</h2></div><ul className="space-y-3 font-open-sans text-gray-700">{["Project brief and site information review", "Practical layouts and space planning", "Drawings and coordination with registered professionals where required", "BOQs, scope definition, and quotation support", "Construction planning, supervision, and quality checks", "Progress communication and handover preparation"].map((item) => <li key={item} className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-accent mt-1 shrink-0" />{item}</li>)}</ul></div>
          <div className="border-l-0 lg:border-l-2 border-accent/40 lg:pl-10"><h2 className="text-2xl font-poppins font-bold text-primary mb-4 text-balance">Important project note</h2><p className="font-open-sans text-gray-600 leading-relaxed">Precast systems, foundations, structural connections, approvals, and services must be selected for the specific site and building design. Where required, we coordinate with the appropriate registered professionals and authorities. We do not replace engineering, architectural, geotechnical, or statutory sign-off with a generic online design.</p></div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white"><div className="container mx-auto px-4 text-center max-w-3xl"><Building2 className="h-12 w-12 text-construction-gold-text mx-auto mb-5" /><h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold mb-5 text-balance">Let’s plan the right precast solution for your site</h2><p className="text-white/80 font-open-sans text-lg leading-relaxed mb-8">Tell us whether you are planning a home, one rental unit, or a repeatable rental development. We will help you identify the next practical step.</p><Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-poppins font-bold px-8 py-6 text-base"><Link to="/contact?service=Precast%20Homes%20%26%20Rental%20Units">Request a Precast Consultation <ArrowRight className="ml-2 h-5 w-5" /></Link></Button></div></section>
    </main>
    <Footer />
  </div>
);

export default PrecastConstruction;
