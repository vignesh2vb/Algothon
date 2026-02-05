const criteria = [
  { name: 'Problem Understanding', percentage: 95 },
  { name: 'Innovation', percentage: 90 },
  { name: 'Technical Implementation', percentage: 85 },
  { name: 'Feasibility & Scalability', percentage: 80 },
  { name: 'UI / UX', percentage: 75 },
  { name: 'Teamwork', percentage: 88 },
  { name: 'Presentation', percentage: 82 },
];

const EvaluationSection = () => {
  return (
    <section id="evaluation" className="relative py-24 px-4">
      <div className="absolute inset-0 bg-radial-glow opacity-30" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-gradient">Evaluation</span> Criteria
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            How your solutions will be judged by our expert panel
          </p>
        </div>

        <div className="glass-card p-8 md:p-12">
          <div className="space-y-6">
            {criteria.map((item, index) => (
              <div
                key={item.name}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-foreground">{item.name}</span>
                  <span className="text-sm text-primary font-display">{item.percentage}%</span>
                </div>
                <div className="h-3 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-1000 ease-out"
                    style={{
                      width: `${item.percentage}%`,
                      animation: `grow-bar 1.5s ease-out ${index * 0.1}s forwards`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes grow-bar {
          from { width: 0%; }
        }
      `}</style>
    </section>
  );
};

export default EvaluationSection;
