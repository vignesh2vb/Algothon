import tpgitLogo from '@/assets/tpgit-logo.png';
import algothonLogo from '@/assets/algothon.jpg';
import { Rocket, FileText } from 'lucide-react';
import AnimatedText from './AnimatedText';
import CountdownTimer from './CountdownTimer';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

const HeroSection = ({ onRegisterClick }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-3 sm:px-4 py-16 sm:py-20 overflow-hidden">
      {/* Background effects - Grid and Glow only, orbs/particles/stars are now global */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-radial-glow" />

      <div className="relative z-10 text-center w-full max-w-5xl mx-auto">
        {/* Logos - Stack vertically on very small screens */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-16 mb-6 sm:mb-8 animate-slide-up">
          {/* On mobile: horizontal row with logos and center text */}
          <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-16">
            <img
              src={tpgitLogo}
              alt="TPGIT Logo"
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
            />
            <div className="text-center hidden sm:block">
              <h2 className="text-base sm:text-lg md:text-xl font-display text-primary">Thanthai Periyar</h2>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground">Government Institute of Technology</p>
            </div>
            {/* Algothon Logo - wrapper for proper circular display */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0">
              <img
                src={algothonLogo}
                alt="Algothon Logo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* College name visible on mobile below logos */}
          <div className="text-center sm:hidden">
            <h2 className="text-sm font-display text-primary">Thanthai Periyar</h2>
            <p className="text-xs text-muted-foreground">Government Institute of Technology</p>
          </div>
        </div>

        {/* Badge - responsive text */}
        <div className="inline-flex items-center gap-2 glass-card px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 animate-slide-up animate-delay-100 border-white/10 shadow-lg">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium">
            Department of CSE presents
          </span>
        </div>

        {/* Main title - fully responsive */}
        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold mb-3 sm:mb-4 animate-slide-up animate-delay-200 leading-tight">
          <span className="text-gradient">Algothon</span>
          <span className="text-gradient hidden xs:inline"> | </span>
          <br className="xs:hidden" />
          <span className="text-gradient">Algotron</span>
          <br className="md:hidden" />
          <span className="text-gradient"> - 2K26</span>
        </h1>

        {/* Subtitle - responsive text */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-xs sm:max-w-md md:max-w-2xl mx-auto animate-slide-up animate-delay-400 px-2">
          An Intra-College Hackathon where ideas are forged into innovation
        </p>

        {/* Animated domains */}
        <div className="mb-8 sm:mb-10 animate-slide-up animate-delay-500">
          <AnimatedText />
        </div>

        {/* CTA Buttons - fully responsive */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-10 sm:mb-16 px-4 sm:px-0 animate-slide-up" style={{ animationDelay: '600ms' }}>
          <button
            onClick={onRegisterClick}
            className="gradient-btn w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-display font-semibold text-primary-foreground flex items-center justify-center gap-2 group text-sm sm:text-base"
          >
            <Rocket className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-y-1" />
            <span className="relative z-10">Register Now</span>
          </button>
          <a
            href="#domains"
            className="glass-card neon-border w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-display font-semibold text-foreground flex items-center justify-center gap-2 hover:bg-primary/10 transition-all duration-300 text-sm sm:text-base"
          >
            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            View Problem Statements
          </a>
        </div>

        {/* Countdown - responsive */}
        <div className="animate-slide-up" style={{ animationDelay: '700ms' }}>
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 uppercase tracking-wider">
            Event Starts In
          </p>
          <CountdownTimer />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
