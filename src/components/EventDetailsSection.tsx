import { Calendar, MapPin, Clock, Users, GraduationCap } from 'lucide-react';

const details = [
  { icon: Calendar, label: 'Date', value: '19 Feb 2026' },
  { icon: MapPin, label: 'Venue', value: 'CSE Seminar Hall' },
  { icon: Clock, label: 'Registration Deadline', value: '11 Feb 2026' },
  { icon: Users, label: 'Team Size', value: '2–4 members' },
  { icon: GraduationCap, label: 'Eligibility', value: 'All TPGIT students' },
];

const EventDetailsSection = () => {
  return (
    <section id="details" className="relative py-24 px-4">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-gradient">Event</span> Details
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {details.map((detail, index) => (
            <div
              key={detail.label}
              className="glass-card p-6 text-center group hover:neon-border transition-all duration-500 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
                <detail.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{detail.label}</p>
              <p className="font-display font-semibold text-foreground">{detail.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventDetailsSection;
