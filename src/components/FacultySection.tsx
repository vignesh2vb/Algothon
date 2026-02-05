import letitia from '@/assets/faculty/letitia.jpg';
import jagadeeswari from '@/assets/faculty/jagadeeswari.png';
import saraswathi from '@/assets/faculty/saraswathi.png';
import jothi from '@/assets/faculty/jothi.png';
import thirugnanasambandan from '@/assets/faculty/thirugnanasambandan.jpg';
import vijayanand from '@/assets/faculty/vijayanand.jpg';
import narayanan from '@/assets/faculty/narayanan.jpg';
import thirunavukkarasu from '@/assets/faculty/thirunavukkarasu.jpeg';
import naveena from '@/assets/faculty/naveena.jpeg';
import vanathi from '@/assets/faculty/vanathi.jpeg';
import priyangaa from '@/assets/faculty/priyangaa.jpg';
import vijayalakshmi from '@/assets/faculty/vijayalakshmi.jpg';
import govindaraj from '@/assets/faculty/govindaraj.jpeg';
import megala from '@/assets/faculty/megala.png';


const facultyData = [
  { name: 'Dr. S. Letitia', qualification: 'M.E., Ph.D.', role: 'Principal', image: letitia },
  { name: 'Dr. N. Jagadeeswari', qualification: 'M.E., Ph.D.', role: 'Faculty Coordinator', image: jagadeeswari },
  { name: 'Dr. K. Saraswathi', qualification: 'M.E., Ph.D.', role: 'Assistant Professor', image: saraswathi },
  { name: 'Prof. B. Jothi', qualification: 'M.E.', role: 'Associate Professor', image: jothi },
  { name: 'Dr. N. Thirugnanasambandan', qualification: 'M.E., Ph.D.', role: 'Assistant Professor', image: thirugnanasambandan },
  { name: 'Dr. S. P. Vijayanand', qualification: 'M.E., Ph.D.', role: 'Assistant Professor', image: vijayanand },
  { name: 'Dr. K. Narayanan', qualification: 'M.E., Ph.D.', role: 'Assistant Professor', image: narayanan },
  { name: 'Mr. K. Thirunavukkarasu', qualification: 'M.E.', role: 'Assistant Professor', image: thirunavukkarasu },
  { name: 'Mrs. N. Naveena Begum', qualification: 'M.E.', role: 'Assistant Professor', image: naveena },
  { name: 'Mrs. S. Vanathi', qualification: 'M.E.', role: 'Assistant Professor', image: vanathi },
  { name: 'Mrs. A. Priyangaa', qualification: 'M.E.', role: 'Assistant Professor', image: priyangaa },
  { name: 'Mrs. P. Vijayalakshmi', qualification: 'M.E.', role: 'Assistant Professor', image: vijayalakshmi },
  { name: 'Mr. C. Govindaraj', qualification: 'Diploma', role: 'Lab Instructor', image: govindaraj },
  { name: 'Ms. S. Megala', qualification: 'B.Sc.', role: 'Lab Instructor', image: megala },
];

const FacultySection = () => {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute inset-0 bg-radial-glow" />

      {/* Floating particles - now global */}

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-gradient">Faculty</span>
            <span className="text-foreground"> Coordinators</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet our dedicated faculty members guiding the hackathon
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {facultyData.map((faculty, index) => (
            <div
              key={faculty.name}
              className="group relative"
              style={{
                animation: `floating ${3 + (index % 3)}s ease-in-out infinite`,
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* Glow effect */}
              <div className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                style={{
                  background: index % 3 === 0
                    ? 'linear-gradient(135deg, hsl(199 89% 48% / 0.4), hsl(175 80% 50% / 0.4))'
                    : index % 3 === 1
                      ? 'linear-gradient(135deg, hsl(270 70% 60% / 0.4), hsl(330 80% 60% / 0.4))'
                      : 'linear-gradient(135deg, hsl(175 80% 50% / 0.4), hsl(199 89% 48% / 0.4))',
                }}
              />

              {/* Card */}
              <div className="relative glass-card p-4 md:p-6 text-center transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-500">
                {/* Avatar with photo */}
                <div className="relative mx-auto mb-4 w-16 h-16 md:w-20 md:h-20">
                  {/* Rotating border */}
                  <div
                    className="absolute inset-0 rounded-full animate-rotate-slow opacity-60"
                    style={{
                      background: `conic-gradient(from 0deg, hsl(199 89% 48%), hsl(270 70% 60%), hsl(175 80% 50%), hsl(199 89% 48%))`,
                      padding: '2px',
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-background" />
                  </div>

                  {/* Photo */}
                  <div className="absolute inset-1 rounded-full overflow-hidden">
                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Name with gradient */}
                <h3 className="text-sm md:text-base font-display font-semibold text-gradient mb-1 leading-tight">
                  {faculty.name}
                </h3>

                {/* Qualification */}
                <p className="text-xs text-muted-foreground mb-1">{faculty.qualification}</p>

                {/* Role badge */}
                <span className="inline-block px-2 py-0.5 text-xs rounded-full bg-primary/20 text-primary border border-primary/30">
                  {faculty.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultySection;
