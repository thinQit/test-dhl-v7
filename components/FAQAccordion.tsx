"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  title?: string
  faqs?: FAQItem[]
}

export default function FAQAccordion({
  title = 'Frequently Asked Questions',
  faqs = [
    { question: 'How do I track a DHL shipment?', answer: 'Use your tracking number in the Track & Trace form to see live shipment milestones.' },
    { question: 'Do you support business account pricing?', answer: 'Yes. Business customers receive tailored rates based on shipment volume and lanes.' },
    { question: 'Can DHL handle customs clearance?', answer: 'Absolutely. Our customs specialists help prepare and process required documentation.' },
    { question: 'How quickly can pickups be arranged?', answer: 'Most pickup requests can be scheduled same day depending on cutoff times.' },
  ],
}: Partial<FAQAccordionProps>) {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="mb-8 text-3xl font-semibold text-[#333333] md:text-4xl">{title}</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, idx) => (
            <AccordionItem key={faq.question} value={'item-' + idx}>
              <AccordionTrigger className="text-left text-[#333333]">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-[#333333]/80">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
