import { Rocket, Trophy, Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface RegistrationChoiceDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSelectAlgothon: () => void;
    onSelectAlgotron: () => void;
}

// Google Form Links
const HACKATHON_FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSdctXWvcpyjKM3YDpMWfe29u6738GrAEJZpCFlc7wqzUgXNRg/viewform?usp=sharing&ouid=116850940251382123866";
const EVENT_FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSem_egKA8xL8LhqNKEnMSRQ-k2WQTm8p7gIHlYzbZtvSM9f3Q/viewform?usp=sharing&ouid=116850940251382123866";

const RegistrationChoiceDialog = ({
    open,
    onOpenChange,
}: RegistrationChoiceDialogProps) => {

    const handleAlgothonClick = () => {
        window.open(HACKATHON_FORM_LINK, '_blank');
        onOpenChange(false);
    };

    const handleAlgotronClick = () => {
        window.open(EVENT_FORM_LINK, '_blank');
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass-card border-white/20 w-[95vw] max-w-lg mx-auto p-0 overflow-hidden shadow-2xl">
                <div className="relative p-4 sm:p-6 md:p-8">
                    {/* Background glow effects */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-primary/20 blur-3xl -z-10" />

                    <DialogHeader className="mb-6 sm:mb-8">
                        <DialogTitle className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-center">
                            <span className="text-gradient">Ready to Join?</span>
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground text-center text-sm sm:text-base mt-2">
                            Select your path and register via Google Forms
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 sm:gap-6">
                        {/* Algothon Option */}
                        <Button
                            onClick={handleAlgothonClick}
                            className="group relative h-auto p-0 bg-transparent hover:bg-transparent border-none block w-full text-left transition-all duration-500"
                        >
                            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl p-4 sm:p-6 glass-card border-primary/20 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all duration-500">
                                {/* Animated gradient bg on hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                                    <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                        <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                                    </div>

                                    <div className="flex-grow min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-lg sm:text-xl font-display font-bold text-foreground flex items-center gap-2">
                                                Algothon
                                                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 text-primary/60" />
                                            </h3>
                                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                                        </div>
                                        <p className="text-xs sm:text-sm text-muted-foreground truncate">Intra-College Hackathon • 19th Feb</p>
                                        <div className="mt-2 flex gap-2">
                                            <span className="inline-block px-2 py-0.5 text-[10px] rounded-full bg-primary/20 text-primary border border-primary/30 uppercase tracking-tighter font-bold">Hackathon</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Button>

                        {/* Algotron Option */}
                        <Button
                            onClick={handleAlgotronClick}
                            className="group relative h-auto p-0 bg-transparent hover:bg-transparent border-none block w-full text-left transition-all duration-500"
                        >
                            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl p-4 sm:p-6 glass-card border-secondary/20 group-hover:border-secondary/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-500">
                                {/* Animated gradient bg on hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                                    <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                        <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
                                    </div>

                                    <div className="flex-grow min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-lg sm:text-xl font-display font-bold text-foreground flex items-center gap-2">
                                                Algotron
                                                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 text-secondary/60" />
                                            </h3>
                                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-secondary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                                        </div>
                                        <p className="text-xs sm:text-sm text-muted-foreground truncate">Technical & Non-Technical • 20th Feb</p>
                                        <div className="mt-2 flex gap-2">
                                            <span className="inline-block px-2 py-0.5 text-[10px] rounded-full bg-secondary/20 text-secondary border border-secondary/30 uppercase tracking-tighter font-bold">Events</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Button>
                    </div>

                    <div className="mt-6 sm:mt-8 text-center relative z-10">
                        <p className="text-[10px] sm:text-xs text-muted-foreground/60 italic flex items-center justify-center gap-1">
                            <Rocket className="w-3 h-3 text-accent" />
                            Opens Google Forms in a new tab
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RegistrationChoiceDialog;
