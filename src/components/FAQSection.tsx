import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Who can participate in Algothon – 2026?',
    answer: 'This is an intra-college hackathon open to all students of Thanthai Periyar Government Institute of Technology, Vellore. Students from all departments and years are welcome to participate.',
  },
  {
    question: 'What is the team size requirement?',
    answer: 'Teams can consist of 2 to 4 members. All team members must be from the same college. Cross-department teams are encouraged for diverse perspectives.',
  },
  {
    question: 'Is there any registration fee?',
    answer: 'No, participation in Algothon – 2026 is completely free for all TPGIT students. Just register with your team and start building!',
  },
  {
    question: 'What domains can we build projects in?',
    answer: 'We have three main domains: Software Edition, Code Battle (AI/ML/Blockchain), and Hardware Edition. You can choose any domain that interests your team.',
  },
  {
    question: 'What should we bring to the hackathon?',
    answer: 'Bring your own laptop, charger, and any hardware if required for your project. We will provide internet connectivity, power supply, and refreshments throughout the event.',
  },
  {
    question: 'How will projects be evaluated?',
    answer: 'Projects will be evaluated based on innovation, technical implementation, impact, and presentation. Our panel of judges includes faculty members and industry experts.',
  },
  {
    question: 'Can we use pre-built templates or code?',
    answer: 'While you can use open-source libraries and frameworks, the core idea and majority of the code should be developed during the hackathon. Pre-built complete projects are not allowed.',
  },
  {
    question: 'Will food and refreshments be provided?',
    answer: 'Yes! We will provide meals, snacks, and beverages throughout the hackathon to keep you energized and focused on building.',
  },
  {
    question: 'What is the difference between Algothon and Algotron?',
    answer: 'Algothon – 2026 refers to the technical hackathon, where participants solve real-world problems through software, hardware, and code battle challenges, conducted on 19/02/2026. Algotron – 2026 refers to the event-based competitions, including technical and non-technical activities, conducted separately on 20/02/2026 with a different registration process.',
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="relative py-24 px-4 overflow-hidden">
      {/* Radial glow only, particles/orbs/stars are global */}
      <div className="absolute inset-0 bg-radial-glow opacity-30" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6">
            <HelpCircle className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">Got Questions?</span>
          </div>
          <h2 className="section-title">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about Algothon – 2026
          </p>
        </div>

        <div className="glass-card p-4 md:p-8 neon-border">
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-border/50 px-4 rounded-lg hover:bg-primary/5 transition-colors"
              >
                <AccordionTrigger className="text-left text-foreground font-display text-sm md:text-base hover:text-primary hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm md:text-base pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
