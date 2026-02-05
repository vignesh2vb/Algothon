import { Phone, MessageCircle } from 'lucide-react';

const coordinators = [
  { name: 'Lakshaya R', role: 'Secretary – Final Year', phone: '+91 8248326770' },
  { name: 'Vignesh V', role: 'Joint Secretary – Third Year', phone: '+919342588529' },
  { name: 'Priyanka S', role: 'Joint Secretary – Third Year', phone: '+91 90470 36043' },
];

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      {/* No local effects, all particles/orbs/stars are global */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-gradient">Contact</span> Us
          </h2>
          <p className="text-muted-foreground">
            Have questions? Reach out to our student coordinators
          </p>
        </div>

        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 bg-primary/20 rounded-full text-primary font-display font-semibold text-sm uppercase tracking-wider">
            Student Coordinators
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {coordinators.map((coordinator, index) => (
            <div
              key={coordinator.name}
              className="glass-card p-6 text-center group hover:neon-border transition-all duration-500 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Avatar placeholder */}
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-display font-bold text-primary-foreground">
                {coordinator.name.split(' ').map(n => n[0]).join('')}
              </div>

              <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                {coordinator.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">{coordinator.role}</p>

              <div className="flex justify-center gap-3">
                <a
                  href={`tel:${coordinator.phone.replace(/\s/g, '')}`}
                  className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label="Call"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href={`https://wa.me/${coordinator.phone.replace(/[+\s]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
