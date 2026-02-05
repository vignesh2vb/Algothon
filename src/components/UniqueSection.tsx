import { Building2, Users2, Layers, GraduationCap, UserCheck, Target } from 'lucide-react';

const uniqueFeatures = [
  { icon: Building2, text: 'Real institutional problems' },
  { icon: Users2, text: 'Cross-department teams' },
  { icon: Layers, text: 'Software + Hardware + Code Battle Tracks' },
  { icon: GraduationCap, text: 'NBA-aligned academic relevance' },
  { icon: UserCheck, text: 'Faculty + Expert evaluation' },
  { icon: Target, text: 'Innovation + Feasibility focused' },
];

const UniqueSection = () => {
  return (
    <section className="relative py-24 px-4">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            What Makes This <span className="text-gradient">Unique</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {uniqueFeatures.map((feature, index) => (
            <div
              key={feature.text}
              className="glass-card p-6 flex items-center gap-4 group hover:neon-border transition-all duration-500 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="font-semibold text-foreground">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UniqueSection;
