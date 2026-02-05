import { useState } from 'react';
import { User, Mail, Phone, GraduationCap, Calendar, Rocket } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface EventRegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const events = [
  { id: 'project-expo', label: 'Project Expo', category: 'technical' },
  { id: 'coding-contest', label: 'Coding Contest', category: 'technical' },
  { id: 'paper-presentation', label: 'Paper Presentation', category: 'technical' },
  { id: 'ai-video', label: 'AI-Based Video Creation', category: 'non-technical' },
  { id: 'ipl-auction', label: 'IPL Auction', category: 'non-technical' },
  { id: 'tamilodu-vilaiyadu', label: 'Tamilodu Vilaiyadu', category: 'non-technical' },
];

const EventRegistrationDialog = ({ open, onOpenChange }: EventRegistrationDialogProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    participantName: '',
    email: '',
    phone: '',
    department: '',
    year: '',
    selectedEvents: [] as string[],
  });

  const handleEventToggle = (eventId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedEvents: prev.selectedEvents.includes(eventId)
        ? prev.selectedEvents.filter(id => id !== eventId)
        : [...prev.selectedEvents, eventId]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.selectedEvents.length === 0) {
      toast({
        title: "Please select at least one event",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('event_registrations')
        .insert({
          participant_name: formData.participantName,
          email: formData.email,
          phone: formData.phone,
          department: formData.department,
          year: formData.year,
          selected_events: formData.selectedEvents,
        });

      if (error) throw error;

      toast({
        title: "Registration Successful!",
        description: "You have been registered for Algotron – 2026 events.",
      });
      onOpenChange(false);
      setFormData({
        participantName: '',
        email: '',
        phone: '',
        department: '',
        year: '',
        selectedEvents: [],
      });
    } catch (error) {
      console.error('Registration error:', error);
      toast({
        title: "Registration Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-primary/30 w-[95vw] max-w-md mx-auto max-h-[85vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-display text-gradient">
            Register for Algotron – 2026
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            <div className="space-y-0.5 mt-1 text-xs sm:text-sm">
              <p><strong>Hackathon:</strong> 19/02/2026</p>
              <p><strong>Events:</strong> 20/02/2026</p>
            </div>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 mt-3 sm:mt-4">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="participantName" className="text-foreground flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-primary" />
              Participant Name
            </Label>
            <Input
              id="participantName"
              placeholder="Enter your name"
              value={formData.participantName}
              onChange={(e) => setFormData({ ...formData, participantName: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="eventEmail" className="text-foreground flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-primary" />
              Email Address
            </Label>
            <Input
              id="eventEmail"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="eventPhone" className="text-foreground flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              Phone Number
            </Label>
            <Input
              id="eventPhone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-foreground flex items-center gap-1.5 text-sm">
                <GraduationCap className="w-4 h-4 text-primary" />
                Department
              </Label>
              <Select
                value={formData.department}
                onValueChange={(value) => setFormData({ ...formData, department: value })}
                required
              >
                <SelectTrigger className="bg-background/50 border-border focus:border-primary text-xs sm:text-sm">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent className="glass-card border-border">
                  <SelectItem value="cse">CSE</SelectItem>
                  <SelectItem value="ece">ECE</SelectItem>
                  <SelectItem value="eee">EEE</SelectItem>
                  <SelectItem value="mech">Mech</SelectItem>
                  <SelectItem value="civil">Civil</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <Label className="text-foreground flex items-center gap-1.5 text-sm">
                <Calendar className="w-4 h-4 text-primary" />
                Year
              </Label>
              <Select
                value={formData.year}
                onValueChange={(value) => setFormData({ ...formData, year: value })}
                required
              >
                <SelectTrigger className="bg-background/50 border-border focus:border-primary text-xs sm:text-sm">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent className="glass-card border-border">
                  <SelectItem value="1">1st Year</SelectItem>
                  <SelectItem value="2">2nd Year</SelectItem>
                  <SelectItem value="3">3rd Year</SelectItem>
                  <SelectItem value="4">Final Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <Label className="text-foreground font-semibold text-sm">Select Events</Label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <p className="text-[10px] sm:text-xs text-primary font-semibold">Technical</p>
                {events.filter(e => e.category === 'technical').map((event) => (
                  <div key={event.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={event.id}
                      checked={formData.selectedEvents.includes(event.id)}
                      onCheckedChange={() => handleEventToggle(event.id)}
                    />
                    <label htmlFor={event.id} className="text-xs sm:text-sm text-foreground cursor-pointer">
                      {event.label}
                    </label>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <p className="text-[10px] sm:text-xs text-secondary font-semibold">Non-Technical</p>
                {events.filter(e => e.category === 'non-technical').map((event) => (
                  <div key={event.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={event.id}
                      checked={formData.selectedEvents.includes(event.id)}
                      onCheckedChange={() => handleEventToggle(event.id)}
                    />
                    <label htmlFor={event.id} className="text-xs sm:text-sm text-foreground cursor-pointer">
                      {event.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full gradient-btn text-primary-foreground font-display font-semibold py-2.5 sm:py-3 mt-4 sm:mt-6 text-sm sm:text-base"
          >
            <Rocket className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            {isSubmitting ? 'Submitting...' : 'Submit Registration'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EventRegistrationDialog;