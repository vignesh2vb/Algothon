import { Award, Trophy, Sparkles, Presentation } from 'lucide-react';
import BackgroundEffect from './BackgroundEffect';

const benefits = [
  {
    icon: Award,
    title: 'Certificates for All',
    description: 'Every participant receives a certificate of participation',
  },
  {
    icon: Trophy,
    title: 'Cash Prizes',
    description: 'Exciting cash prizes for top performers',
  },
  {
    icon: Sparkles,
    title: 'Skill Enhancement',
    description: 'Level up your technical and soft skills',
  },
  {
    icon: Presentation,
    title: 'Project Showcase',
    description: 'Present your innovation to faculty and experts',
  },
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-40" />
      <BackgroundEffect color="primary" orbCount={2} particleCount={20} />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Why <span className="text-gradient">Participate?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="glass-card p-8 text-center group hover:neon-border transition-all duration-500 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-secondary p-4 group-hover:animate-glow">
                <benefit.icon className="w-full h-full text-primary-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
