import { useState } from 'react';
import { Monitor, Swords, Cpu, ChevronRight, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

// Import domain images
import grievanceSystem from '@/assets/domains/grievance-system.jpg';
import noticeBoard from '@/assets/domains/notice-board.jpg';
import coPoSystem from '@/assets/domains/co-po-system.jpg';
import studentPrediction from '@/assets/domains/student-prediction.jpg';
import blockchainCert from '@/assets/domains/blockchain-cert.jpg';
import cybersecurity from '@/assets/domains/cybersecurity.jpg';
import smartParking from '@/assets/domains/smart-parking.jpg';
import irrigationSystem from '@/assets/domains/irrigation-system.jpg';

type DomainType = 'all' | 'software' | 'code-battle' | 'hardware';

interface ProblemDetail {
  background: string;
  description: string;
  keyParameters: string[];
  expectedSolution: string[];
}

interface ProblemStatement {
  title: string;
  shortDescription: string;
  image: string;
  details: ProblemDetail;
}

interface Domain {
  id: DomainType;
  icon: typeof Monitor;
  title: string;
  description: string;
  color: string;
  problems: ProblemStatement[];
}

const domains: Domain[] = [
  {
    id: 'software',
    icon: Monitor,
    title: 'Software',
    description: 'Build innovative software solutions that solve real-world academic and institutional problems.',
    color: 'from-primary to-neon-cyan',
    problems: [
      {
        title: 'Student Grievance Redressal System',
        shortDescription: 'Build a platform for students to submit and track grievances with admin dashboard',
        image: grievanceSystem,
        details: {
          background: 'Students often face academic and administrative issues but hesitate to report them due to lack of transparency, anonymity, and tracking mechanisms.',
          description: 'Develop a secure and centralized grievance redressal system that allows students to submit complaints and track their resolution status.',
          keyParameters: [
            'Grievance categories (academic, administrative, hostel, examination)',
            'Anonymous and identified complaint options',
            'Role-based grievance handling and escalation',
            'Status tracking and resolution timelines',
            'Secure data storage and confidentiality'
          ],
          expectedSolution: [
            'A grievance management portal with secure grievance submission',
            'Automated routing to concerned authorities',
            'Real-time status tracking for students',
            'Dashboards for monitoring unresolved cases',
            'Escalation and feedback mechanisms'
          ]
        }
      },
      {
        title: 'Digital Notice Board System',
        shortDescription: 'Create an interactive digital notice board with real-time updates and notifications',
        image: noticeBoard,
        details: {
          background: 'Paper-based notice boards delay information sharing, cause inefficiencies, and limit accessibility. Students often miss critical updates (academic, exams, placements, events) if not present on campus. With a digital ecosystem emerging in higher education, a centralized and real-time notice system is essential.',
          description: 'Currently, publishing notices requires manual printing and physical display. This is time consuming and fails to reach all stakeholders quickly. A digital solution should replace manual boards with an interactive, centralized platform accessible via web, mobile, and campus display screens.',
          keyParameters: [
            'Role-based access (Admin, HOD, Faculty, Placement Cell, Exam Cell)',
            'Notice categories: academic, exams, placements, cultural, sports, circulars',
            'Content types: text, PDFs, images, links, videos',
            'Target audience: department/year/whole campus',
            'Priority levels: urgent, important, general',
            'Real-time publishing with scheduling options',
            'Archive with search and filter options',
            'Multi-device accessibility (desktop, mobile, kiosks)'
          ],
          expectedSolution: [
            'A centralized digital notice system with secure login for authorized staff',
            'Role- and department-based posting and filtering',
            'Real-time notifications via web, app, or email',
            'Multimedia support for announcements',
            'Auto-refresh display screens across campus',
            'Archive for old notices with keyword search',
            'Analytics on notice views and reach'
          ]
        }
      },
      {
        title: 'CO-PO Attainment Software',
        shortDescription: 'Develop a system to calculate and visualize Course Outcome and Program Outcome attainments',
        image: coPoSystem,
        details: {
          background: 'NBA accreditation requires institutions to track and report Course Outcomes (COs) and Program Outcomes (POs). Manual spreadsheet-based COPO calculations are tedious, error prone, and non-standardized. Institutions need a dedicated system to automate outcome mapping, calculation, and reporting.',
          description: 'Currently, COPO attainment mapping involves manual data entry of assessments, making it difficult to manage large datasets across multiple courses and semesters. A software platform should automate COPO calculations, integrate assessment data, and generate NBA compliant reports.',
          keyParameters: [
            'CO, PO, and PSO definitions and mapping matrices',
            'Direct assessment data: internal tests, assignments, lab records, end-semester exams',
            'Indirect assessment data: surveys, alumni/employer feedback',
            'Configurable weightage for direct vs. indirect methods',
            'Attainment calculation formulas (as per NBA guidelines)',
            'Visualization of outcomes (bar charts, radar charts, heatmaps)',
            'Multi-course and multi-department support',
            'Report export in NBA/NAAC formats'
          ],
          expectedSolution: [
            'A COPO attainment software with faculty login to define mappings and upload assessment data',
            'Automatic attainment calculation using predefined formulas',
            'Visualization dashboards for outcome analysis',
            'NBA-compliant report generation',
            'Multi-level analytics (course → program → department → institution)',
            'Historical data tracking to monitor improvements over time'
          ]
        }
      },
    ],
  },
  {
    id: 'code-battle',
    icon: Swords,
    title: 'Code Battle',
    description: 'Compete by building intelligent, data-driven, and secure solutions using AI, ML, and Blockchain concepts.',
    color: 'from-secondary to-neon-pink',
    problems: [
      {
        title: 'Student Performance Prediction System',
        shortDescription: 'ML model to predict student academic performance based on various parameters',
        image: studentPrediction,
        details: {
          background: 'Educational institutions often fail to identify academically weak students at an early stage due to the absence of predictive analytics. Without early warnings, students receive support only after poor results appear. A data-driven prediction system can help faculty take timely academic interventions and improve overall student performance.',
          description: 'Build a Student Performance Prediction System that analyses attendance records and academic performance data to predict student outcomes and identify at-risk students before final examinations. The system should be designed for use by faculty members, academic coordinators, and department administrators.',
          keyParameters: [
            'For Faculty Users: View student-wise performance predictions (Pass / Fail / Risk level), identify students with low attendance or poor internal marks, receive early warning alerts for at-risk students, track performance trends across internal tests, filter students by class, subject, attendance range, risk category',
            'For Academic Coordinators / HOD: Dashboard overview of total students, number of at-risk students, pass vs fail prediction ratio, class-wise and semester-wise analytics, downloadable reports (PDF / Excel) for academic reviews, support for planning remedial classes and mentoring',
            'For Students (Optional View): View their predicted performance status, see improvement suggestions based on attendance and marks, receive alerts for low attendance and risk of failure'
          ],
          expectedSolution: [
            'Prediction Results: Student Name/ID, Attendance Percentage, Academic Performance Score, Predicted Outcome (Safe/Moderate Risk/High Risk), Confidence/risk score (0–100%)',
            'Early Warning Alerts: Automatic alerts when attendance falls below threshold (e.g., 75%) or internal marks decline, alerts displayed on dashboard or sent via email',
            'Dashboard & Visualization: Bar charts for subject-wise performance, line graphs showing student progress over time, pie charts for risk distribution, comparison of attendance vs marks',
            'Complete system with data preprocessing and ML model training, accurate student-wise performance prediction, user-friendly dashboards, early warning alerts, and reports supporting academic interventions'
          ]
        }
      },
      {
        title: 'Blockchain Certificate Verification',
        shortDescription: 'Decentralized system for issuing and verifying academic certificates',
        image: blockchainCert,
        details: {
          background: 'Fake academic certificates and manual verification processes reduce institutional credibility and cause delays for employers, universities, and verification authorities. Traditional certificate verification systems are centralized, vulnerable to tampering, and time-consuming. A blockchain-based solution ensures authenticity, transparency, and instant verification.',
          description: 'Develop a Blockchain-Based Certificate Verification System that enables educational institutions to issue tamper-proof digital certificates and allows third parties to verify them instantly using blockchain technology. Each certificate must be securely recorded on the blockchain so that it cannot be altered or forged, while remaining easily verifiable through a QR code or cryptographic hash. The system should be suitable for colleges, universities, placement cells, employers, and verification agencies.',
          keyParameters: [
            'For Institution / Admin: Issue digital certificates to students, upload certificate details (Name, Register No, Course, Year, Grade), generate a unique hash for each certificate, store the hash securely on the blockchain, maintain a permanent audit trail of issued certificates, revoke or mark certificates if required (optional)',
            'For Students: Access their issued digital certificates, download or share certificate QR code / hash, prove authenticity without sharing original documents',
            'For Verifiers (Employers / Universities): Upload or scan a certificate QR code, verify certificate authenticity instantly, view verification result (Valid/Tampered/Not Found), verify without logging in (read-only access)'
          ],
          expectedSolution: [
            'Blockchain Layer: Stores certificate hashes (not full certificates), ensures immutability and transparency. Technologies: Ethereum / Polygon / Hyperledger (simulation allowed), Ganache (for local testing)',
            'Backend / Smart Contract: Smart contract to add certificate hash, verify certificate hash, maintain issuer identity. Written using Solidity (Ethereum-based) or Chain code (Hyperledger – optional)',
            'Frontend / Interface: Admin dashboard for certificate issuance, student certificate view page, public verification page, QR code scanner / hash input field',
            'Complete system with tamper-proof certificate storage using blockchain, secure hash-based certificate records, instant certificate verification via QR code or hash, transparent audit trail, reduced verification time and fraud prevention'
          ]
        }
      },
      {
        title: 'Campus Cybersecurity Threat Detection',
        shortDescription: 'AI-powered system to detect and prevent cybersecurity threats on campus network',
        image: cybersecurity,
        details: {
          background: 'Educational institutions face an increasing number of cyber threats such as unauthorized access, malware attacks, and abnormal network behaviour.',
          description: 'Develop an AI-based system that analyses network activity data to detect cybersecurity threats in real time and classify them based on severity.',
          keyParameters: [
            'Network traffic logs (CSV / JSON format)',
            'Login attempt records',
            'Request frequency and packet size data',
            'Source and destination IP information',
            'Protocol type (TCP / UDP / HTTP)'
          ],
          expectedSolution: [
            'Real-time detection of suspicious or malicious activities',
            'Alert dashboard displaying detected threats',
            'Severity-based classification (Low / Medium / High) for each threat'
          ]
        }
      },
    ],
  },
  {
    id: 'hardware',
    icon: Cpu,
    title: 'Hardware',
    description: 'Design smart hardware systems using sensors, controllers, and automation to improve efficiency.',
    color: 'from-accent to-primary',
    problems: [
      {
        title: 'Smart Parking Management System',
        shortDescription: 'IoT-based solution for real-time parking space monitoring and guidance',
        image: smartParking,
        details: {
          background: 'In urban and campus environments, limited parking space combined with the absence of real-time monitoring leads to traffic congestion, time wastage, and user inconvenience. Drivers often spend excessive time searching for available parking slots, which increases fuel consumption and crowding. A smart, automated parking management system can significantly improve efficiency and user experience.',
          description: 'Design and develop a Smart Parking Management System that detects parking slot availability in real time and displays the status to users. The system should automatically sense whether a parking slot is occupied or vacant and update this information instantly using visual indicators or display units. The solution should be suitable for college campuses, malls, offices, or public parking areas.',
          keyParameters: [
            'Sensors installed in each parking slot detect vehicle presence',
            'Sensor data is sent to the microcontroller',
            'The controller processes the data and determines slot status',
            'Availability status is displayed on an LCD / LED board at the parking entrance',
            'Indicated using LEDs for each slot',
            '(Optional) Data can be uploaded to a web or mobile interface'
          ],
          expectedSolution: [
            'Real-time detection of parking slot occupancy',
            'Live display of available and occupied slots',
            'Visual indicators for easy identification',
            'Reduced congestion and efficient space utilization',
            'Scalable design for multiple parking slots'
          ]
        }
      },
      {
        title: 'Automated Irrigation System',
        shortDescription: 'Smart irrigation system with soil moisture sensing and weather integration',
        image: irrigationSystem,
        details: {
          background: 'Traditional manual irrigation methods often result in water wastage, over-watering, or under-watering, as they do not consider real-time soil conditions. Inconsistent irrigation affects crop growth and increases water consumption. An automated system that responds to soil moisture levels can ensure optimal water usage and improve agricultural efficiency.',
          description: 'Design and develop an Automated Irrigation System that monitors soil moisture levels and automatically controls water supply. The system should activate irrigation only when the soil moisture falls below a predefined threshold and stop watering once adequate moisture is achieved. The solution should be suitable for agricultural fields, gardens, greenhouses, and campus landscaping.',
          keyParameters: [
            'Soil moisture sensors continuously measure moisture levels in the soil',
            'Sensor data is sent to the microcontroller',
            'The controller compares the value with a predefined threshold',
            'If moisture is low: Water pump / valve is turned ON',
            'If moisture reaches the required level: Pump / valve is turned OFF automatically'
          ],
          expectedSolution: [
            'Automatic water control based on real-time soil moisture',
            'Reduced water wastage',
            'Consistent and optimal irrigation',
            'Improved crop health and yield',
            'Scalable design for multiple zones or fields'
          ]
        }
      },
      {
        title: 'IoT-Based Smart Classroom Automation',
        shortDescription: 'Automated control of classroom appliances based on occupancy and schedules',
        image: grievanceSystem, // Reusing image
        details: {
          background: 'In many educational institutions, classroom electrical devices such as lights, fans, air conditioners, and projectors are often left switched ON even when classrooms are unoccupied. This leads to unnecessary electricity consumption, increased power bills, and energy wastage. A smart, automated solution is required to manage classroom appliances efficiently without relying on manual intervention.',
          description: 'Design and develop an IoT-Based Smart Classroom Automation System that automatically controls classroom electrical appliances based on occupancy detection and timetable schedules. The system should detect the presence of students or faculty in the classroom and turn ON the required devices automatically. When the classroom is unoccupied or outside scheduled hours, the system should turn OFF all appliances to save energy. Manual override functionality must also be provided for user control. The solution should be suitable for schools, colleges, training centers, and smart campuses.',
          keyParameters: [
            'Motion / IR sensors detect human presence inside the classroom',
            'Sensor data is sent to the microcontroller',
            'The controller checks occupancy status and timetable or scheduled class timing',
            'If the classroom is occupied and within scheduled hours: Electrical appliances are turned ON automatically',
            'If the classroom is unoccupied or outside scheduled hours: Appliances are turned OFF automatically',
            'Manual override allows users to control devices when needed'
          ],
          expectedSolution: [
            'Automatic ON/OFF control of classroom devices',
            'Energy-efficient classroom operation',
            'Reduced electricity consumption',
            'Centralized monitoring and control via IoT dashboard',
            'Improved sustainability and smart campus management'
          ]
        }
      },
    ],
  },
];

interface ProblemModalProps {
  problem: ProblemStatement | null;
  domainTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

const ProblemModal = ({ problem, domainTitle, isOpen, onClose }: ProblemModalProps) => {
  if (!problem) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 glass-card border-primary/30">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center gap-2 text-sm text-primary mb-2">
            <span className="px-3 py-1 bg-primary/20 rounded-full">{domainTitle}</span>
          </div>
          <DialogTitle className="text-2xl md:text-3xl font-display font-bold text-foreground">
            {problem.title}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh] p-6 pt-4">
          <div className="space-y-6">
            {/* Background */}
            <div>
              <h3 className="text-lg font-display font-semibold text-primary mb-3">Background</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.details.background}</p>
            </div>

            {/* Problem Description */}
            <div>
              <h3 className="text-lg font-display font-semibold text-primary mb-3">Problem Description</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.details.description}</p>
            </div>

            {/* Key Parameters */}
            <div>
              <h3 className="text-lg font-display font-semibold text-primary mb-3">Key Parameters</h3>
              <ul className="space-y-2">
                {problem.details.keyParameters.map((param, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{param}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expected Solution */}
            <div>
              <h3 className="text-lg font-display font-semibold text-primary mb-3">Expected Solution</h3>
              <ul className="space-y-2">
                {problem.details.expectedSolution.map((solution, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <ChevronRight className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

const DomainsSection = () => {
  const [activeFilter, setActiveFilter] = useState<DomainType>('all');
  const [selectedProblem, setSelectedProblem] = useState<ProblemStatement | null>(null);
  const [selectedDomainTitle, setSelectedDomainTitle] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredDomains = activeFilter === 'all'
    ? domains
    : domains.filter(d => d.id === activeFilter);

  const handleViewMore = (problem: ProblemStatement, domainTitle: string) => {
    setSelectedProblem(problem);
    setSelectedDomainTitle(domainTitle);
    setIsModalOpen(true);
  };

  return (
    <section id="domains" className="relative py-16 md:py-24 px-4">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="section-title text-2xl md:text-3xl lg:text-4xl">
            <span className="text-gradient">Problem</span> Domains
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base px-2">
            Choose your battleground. Each domain presents unique challenges designed to push your limits.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12 px-2">
          {(['all', 'software', 'code-battle', 'hardware'] as DomainType[]).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 md:px-6 py-2 rounded-full font-display text-xs md:text-sm uppercase tracking-wider transition-all duration-300 ${activeFilter === filter
                ? 'gradient-btn text-primary-foreground'
                : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/30'
                }`}
            >
              {filter === 'all' ? 'All Domains' : filter === 'code-battle' ? 'Code Battle' : filter}
            </button>
          ))}
        </div>

        {/* Domain cards */}
        <div className="space-y-8 md:space-y-12">
          {filteredDomains.map((domain, domainIndex) => (
            <div
              key={domain.id}
              className="domain-card animate-slide-up"
              style={{ animationDelay: `${domainIndex * 100}ms` }}
            >
              {/* Domain Header */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br ${domain.color} p-3 md:p-4 flex items-center justify-center flex-shrink-0`}>
                  <domain.icon className="w-8 h-8 md:w-9 md:h-9 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-foreground">
                    {domain.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base mt-1">
                    {domain.description}
                  </p>
                </div>
              </div>

              {/* Problem Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {domain.problems.map((problem) => (
                  <div
                    key={problem.title}
                    className="bg-muted/30 rounded-xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300 group flex flex-col"
                  >
                    {/* Problem Image */}
                    <div className="relative w-full h-36 md:h-44 overflow-hidden">
                      <img
                        src={problem.image}
                        alt={problem.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-75 contrast-125"
                      />
                      {/* Brand-aligned Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent mix-blend-multiply opacity-60 bg-${domain.id === 'code-battle' ? 'secondary' : 'primary'}/20`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                    </div>

                    {/* Problem Content */}
                    <div className="p-4 md:p-5 flex flex-col flex-grow">
                      <h4 className="font-display font-semibold text-foreground mb-2 text-base md:text-lg">
                        {problem.title}
                      </h4>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                        {problem.shortDescription}
                      </p>
                      <button
                        onClick={() => handleViewMore(problem, domain.title)}
                        className="w-full glass-card px-4 py-2.5 rounded-lg text-sm font-display font-medium text-primary hover:bg-primary/10 hover:border-primary/30 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                      >
                        View More
                        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Problem Details Modal */}
      <ProblemModal
        problem={selectedProblem}
        domainTitle={selectedDomainTitle}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default DomainsSection;
