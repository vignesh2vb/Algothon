import { Code, FileText, Presentation, Video, Trophy, Gamepad2, Calendar, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import EventRegistrationDialog from './EventRegistrationDialog';

const technicalEvents = [
  { icon: Code, title: 'Project Expo', description: 'Showcase your innovative projects' },
  { icon: FileText, title: 'Coding Contest', description: 'Test your programming skills' },
  { icon: Presentation, title: 'Paper Presentation', description: 'Present your research papers' },
];

const nonTechnicalEvents = [
  { icon: Video, title: 'AI-Based Video Creation', description: 'Create videos using AI tools' },
  { icon: Trophy, title: 'IPL Auction', description: 'Experience the thrill of IPL bidding' },
  { icon: Gamepad2, title: 'Tamilodu Vilaiyadu', description: 'Fun traditional Tamil games' },
];

const EventsSection = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <section id="events" className="relative py-16 md:py-24 px-4">
      <div className="absolute inset-0 bg-radial-glow opacity-30" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title text-2xl md:text-3xl lg:text-4xl">
            <span className="text-gradient">Algotron</span> – 2026
          </h2>
          <p className="text-xl font-display font-semibold text-primary mt-2">
            20/02/2026
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Participate in a variety of technical and non-technical events
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Technical Events */}
          <div className="glass-card p-6 md:p-8 neon-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-neon-cyan flex items-center justify-center">
                <Code className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-foreground">
                Technical Events
              </h3>
            </div>
            
            <div className="space-y-4">
              {technicalEvents.map((event, index) => (
                <div
                  key={event.title}
                  className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 group animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <event.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Non-Technical Events */}
          <div className="glass-card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-neon-pink flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-foreground">
                Non-Technical Events
              </h3>
            </div>
            
            <div className="space-y-4">
              {nonTechnicalEvents.map((event, index) => (
                <div
                  key={event.title}
                  className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl border border-border/50 hover:border-secondary/30 transition-all duration-300 group animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
                    <event.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Date Clarification */}
        <div className="mt-8 text-center space-y-6">
          <div className="inline-flex flex-col sm:flex-row gap-4 sm:gap-8 glass-card px-6 py-4 rounded-xl text-sm">
            <span className="text-muted-foreground">
              <span className="font-semibold text-foreground">Hackathon (Algothon):</span> 19/02/2026
            </span>
            <span className="hidden sm:block text-border">|</span>
            <span className="text-muted-foreground">
              <span className="font-semibold text-foreground">Events (Algotron):</span> 20/02/2026
            </span>
          </div>

          <div>
            <Button 
              onClick={() => setIsRegistrationOpen(true)}
              className="gradient-btn text-primary-foreground font-display font-semibold px-8 py-3"
            >
              Register for Algotron Events
            </Button>
          </div>
        </div>
      </div>

      <EventRegistrationDialog 
        open={isRegistrationOpen} 
        onOpenChange={setIsRegistrationOpen} 
      />
    </section>
  );
};

export default EventsSection;
