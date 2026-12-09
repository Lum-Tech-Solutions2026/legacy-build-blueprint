import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const FAQ_ITEMS = [
  {
    question: "What services does Lum Tech Building Solutions provide?",
    answer: "We provide residential construction, turnkey project solutions, architectural drawings, Bills of Quantities (BOQs), project management, renovations, extensions, roofing, waterproofing, tiling, and painting.",
  },
  {
    question: "Do you help with building plans and municipal submissions?",
    answer: "Yes. We help clients prepare professional building plans and BOQs and can guide the project through the planning and submission process. We will explain which professional services and approvals are required for your specific project before work begins.",
  },
  {
    question: "What is a BOQ and why do I need one?",
    answer: "A Bill of Quantities lists the work items, materials, quantities, and cost allowances needed for a project. It helps you understand the expected scope, compare quotations more fairly, control changes, and plan your budget with greater confidence.",
  },
  {
    question: "How much does a construction project cost?",
    answer: "The cost depends on the design, size, finishes, site conditions, location, and scope of work. We do not provide misleading one-size-fits-all prices. After understanding your project, we prepare a clearer scope and quotation or cost plan for your requirements.",
  },
  {
    question: "How long will my project take?",
    answer: "Timelines vary according to the project size, approvals, site readiness, material availability, weather, and the level of finishes. During consultation, we help establish a realistic programme and explain the key stages and dependencies.",
  },
  {
    question: "Are you NHBRC registered?",
    answer: "Lum Tech Building Solutions is NHBRC registered. We maintain a compliance-focused approach and help clients understand the documentation and construction requirements relevant to their residential project.",
  },
  {
    question: "Which areas do you serve?",
    answer: "We are based in Pietermaritzburg and serve clients across the KwaZulu-Natal Midlands. Contact us with your project location and we will confirm availability and the most practical next step.",
  },
  {
    question: "What happens after I request a consultation?",
    answer: "We review your project details, contact you to clarify the scope, discuss your priorities and budget, and recommend the next planning step. This may include a site discussion, drawings, a BOQ, a quotation, or project-management support.",
  },
];

interface FAQSectionProps {
  compact?: boolean;
}

const FAQSection = ({ compact = false }: FAQSectionProps) => (
  <section className={`bg-construction-light ${compact ? "py-16" : "py-20 lg:py-24"}`} aria-labelledby="faq-heading">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <p className="text-accent font-poppins font-semibold tracking-[0.16em] uppercase text-sm mb-3">Clear answers before you build</p>
        <h2 id="faq-heading" className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold text-primary mb-4 text-balance">Frequently Asked Questions</h2>
        <p className="text-gray-600 font-open-sans text-lg">Planning a building project can feel overwhelming. Here are answers to the questions clients ask us most often.</p>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-border px-5 md:px-8">
        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem value={`faq-${index}`} key={item.question}>
              <AccordionTrigger className="text-left font-poppins font-semibold text-primary hover:text-accent py-5">{item.question}</AccordionTrigger>
              <AccordionContent className="text-gray-600 font-open-sans leading-relaxed pb-5">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
        <Button asChild className="bg-gradient-accent hover:opacity-90 text-accent-foreground font-poppins font-semibold">
          <Link to="/contact">Request a Project Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
        <Button asChild variant="outline" className="font-poppins font-semibold border-primary/20 text-primary hover:bg-primary/5">
          <a href="https://wa.me/27634127228" target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4" />Ask us on WhatsApp</a>
        </Button>
      </div>
    </div>
  </section>
);

export default FAQSection;
