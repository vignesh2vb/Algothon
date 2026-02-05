const Footer = () => {
  return (
    <footer className="relative py-12 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-6">
          <h3 className="text-2xl font-display font-bold">
            <span className="text-gradient">Algothon – 2026</span>
            <span className="text-foreground"> | Algotron – 2026</span>
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Think • Build • Impact
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#domains" className="hover:text-primary transition-colors">Domains</a>
          <a href="#events" className="hover:text-primary transition-colors">Events</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        
        <p className="text-sm text-muted-foreground">
          © 2026 Department of Computer Science & Engineering, TPGIT. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
