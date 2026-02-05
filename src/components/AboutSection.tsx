import { Lightbulb, Wrench, Brain, Calendar } from 'lucide-react';

const focusAreas = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Push boundaries and create novel solutions to real-world problems',
  },
  {
    icon: Wrench,
    title: 'Practical Implementation',
    description: 'Build working prototypes that demonstrate feasibility',
  },
  {
    icon: Brain,
    title: 'Industry-Ready Thinking',
    description: 'Develop skills that translate directly to professional environments',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      {/* Local grid and glow only, particles/orbs are global */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute inset-0 bg-radial-glow opacity-50" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Date Banner */}
        <div className="flex justify-center mb-12 animate-slide-up">
          <div className="glass-card px-6 py-4 md:px-10 md:py-6 flex flex-col md:flex-row items-center gap-4 md:gap-12 border-primary/30 shadow-[0_0_20px_rgba(0,212,255,0.15)] relative overflow-hidden group hover:border-primary/50 transition-all duration-500">
            {/* Background shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-text-shimmer" />

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-foreground">Hackathon (Algothon):</span>
                <span className="text-primary font-mono font-medium tracking-wider">19/02/2026</span>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-border/50" />

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-secondary" />
              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-foreground">Events (Algotron):</span>
                <span className="text-secondary font-mono font-medium tracking-wider">20/02/2026</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-gradient">About</span> The Hackathon
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            Algothon – 2026 is a high-intensity intra-college hackathon conducted by the Department of Computer Science and Engineering, designed to bridge
            academic knowledge with real-world problem solving. Participants collaborate, innovate,
            and build impactful solutions within a competitive yet supportive environment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <div
              key={area.title}
              className="glass-card p-8 text-center group hover:neon-border transition-all duration-500 animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 group-hover:animate-glow">
                <area.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                {area.title}
              </h3>
              <p className="text-muted-foreground">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <div className="mt-16 text-center">
          <p className="text-2xl md:text-3xl font-display italic text-gradient">
            "Think • Build • Impact"
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
