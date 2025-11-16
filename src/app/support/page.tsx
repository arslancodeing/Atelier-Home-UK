import { ContactForm } from '@/components/support/ContactForm';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Mail, Phone, Wrench, Sparkles, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What are your delivery times?",
    answer: "Standard delivery for most items is 5-7 working days within the UK. For larger furniture pieces, please allow up to 14 days. We will contact you to arrange a suitable delivery slot."
  },
  {
    question: "What is your return policy?",
    answer: "You can return most items within 30 days of receipt for a full refund or exchange, provided they are in their original condition and packaging. Custom-made items are non-returnable unless faulty."
  },
  {
    question: "Do you offer assembly services?",
    answer: "Yes, we offer a professional assembly service for an additional fee. You can select this option at checkout. Most of our items, however, are designed for simple self-assembly."
  },
  {
    question: "How can I track my order?",
    answer: "You can track your order using the 'Order Tracking' link in our website's main navigation. You will need your order ID, which can be found in your confirmation email."
  },
   {
    question: "Do you ship internationally?",
    answer: "Currently, we only ship within the United Kingdom. We hope to expand to other regions in the future."
  },
  {
    question: "What if my item arrives damaged?",
    answer: "We're very sorry to hear that. Please contact our support team within 48 hours of delivery with photos of the damage, and we will arrange for a replacement or refund."
  }
];

const careGuides = [
    {
        question: "How do I care for my solid wood furniture?",
        answer: "Wipe your solid wood furniture with a soft, dry cloth. Avoid placing it in direct sunlight or near heat sources. For spills, wipe immediately with a slightly damp cloth and dry. Use coasters to prevent water marks."
    },
    {
        question: "What's the best way to clean fabric upholstery?",
        answer: "For general maintenance, vacuum your upholstery regularly with a soft brush attachment. For spills, blot immediately—do not rub. Use a professional upholstery cleaner or a mild soap and water solution, testing on an inconspicuous area first."
    },
    {
        question: "How should I maintain metal components?",
        answer: "Dust metal parts with a soft, dry cloth. For smudges, use a damp cloth and a mild detergent if necessary. Dry thoroughly to prevent any water spots or rust."
    }
];

const assemblyInstructions = [
    {
        question: "Where can I find assembly instructions for my product?",
        answer: "Assembly instructions are included in the packaging for your item. If you've misplaced them, you can often download a digital copy from the product's page on our website using the 'Download Dimensions PDF' link, which sometimes includes assembly steps."
    },
    {
        question: "What tools will I need for assembly?",
        answer: "Most of our furniture requires basic tools like a screwdriver and an Allen key (which is often included). We recommend checking the product page or the instruction manual for a specific list of required tools."
    }
]

export default function SupportPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl">Customer Support</h1>
        <p className="mt-2 text-lg text-muted-foreground">We're here to help. How can we assist you?</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="font-headline text-3xl mb-6 flex items-center gap-3"><HelpCircle className="text-primary"/>Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem value={`item-${index}`} key={`faq-${index}`}>
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent>
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
             <div>
              <h2 className="font-headline text-3xl mb-6 flex items-center gap-3"><Sparkles className="text-primary"/>Furniture Care Guides</h2>
                <Accordion type="single" collapsible className="w-full">
                    {careGuides.map((guide, index) => (
                        <AccordionItem value={`item-${index}`} key={`care-${index}`}>
                            <AccordionTrigger>{guide.question}</AccordionTrigger>
                            <AccordionContent>
                                {guide.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
             <div>
              <h2 className="font-headline text-3xl mb-6 flex items-center gap-3"><Wrench className="text-primary"/>Assembly Instructions</h2>
                <Accordion type="single" collapsible className="w-full">
                    {assemblyInstructions.map((instruction, index) => (
                        <AccordionItem value={`item-${index}`} key={`assembly-${index}`}>
                            <AccordionTrigger>{instruction.question}</AccordionTrigger>
                            <AccordionContent>
                                {instruction.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
        <div className="space-y-8">
            <div>
              <h2 className="font-headline text-3xl mb-6">Send us a Message</h2>
              <ContactForm />
            </div>
            <div>
              <h2 className="font-headline text-3xl mb-6">Contact Details</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>01234 567 890</span>
                </div>
                 <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>support@atelierhome.co.uk</span>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
