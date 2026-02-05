import { UserPlus, Users, FileQuestion, CheckCircle, Code, Upload, ClipboardCheck, Trophy } from 'lucide-react';

const timelineSteps = [
  { icon: UserPlus, title: 'Registration', description: 'Sign up with your team details' },
  { icon: Users, title: 'Team Formation', description: '2–4 members per team' },
  { icon: FileQuestion, title: 'Problem Selection', description: 'Choose your domain & challenge' },
  { icon: CheckCircle, title: 'Idea Validation', description: 'Get your approach approved' },
  { icon: Code, title: 'Development Phase', description: 'Build your solution' },
  { icon: Upload, title: 'Final Submission', description: 'Submit your project' },
  { icon: ClipboardCheck, title: 'Evaluation', description: 'Expert panel review' },
  { icon: Trophy, title: 'Presentation & Results', description: 'Showcase and win!' },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="relative py-24 px-4 overflow-hidden">
      {/* Grid and glow only, particles/orbs/stars are global */}
      <div className="absolute inset-0 bg-radial-glow opacity-30" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-gradient">Hackathon</span> Flow
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your journey from registration to victory
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Central line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

          {timelineSteps.map((step, index) => (
            <div
              key={step.title}
              className={`relative flex items-center mb-12 animate-slide-up ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Content */}
              <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                <div className={`glass-card p-6 inline-block ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'} hover:neon-border transition-all duration-300`}>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>

              {/* Center dot */}
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center pulse-glow">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Empty space */}
              <div className="w-5/12" />
            </div>
          ))}
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

          {timelineSteps.map((step, index) => (
            <div
              key={step.title}
              className="relative flex items-start mb-8 pl-16 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute left-0 z-10">
                <div className="w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center pulse-glow">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
              </div>

              <div className="glass-card p-5 w-full hover:neon-border transition-all duration-300">
                <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
