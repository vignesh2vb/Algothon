import { useState } from 'react';
import { User, Mail, Phone, Users, Rocket } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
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
import { useToast } from '@/hooks/use-toast';

interface RegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const RegistrationDialog = ({ open, onOpenChange }: RegistrationDialogProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    teamName: '',
    leaderName: '',
    email: '',
    phone: '',
    domain: '',
    teamSize: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('hackathon_registrations')
        .insert({
          team_name: formData.teamName,
          leader_name: formData.leaderName,
          email: formData.email,
          phone: formData.phone,
          domain: formData.domain,
          team_size: formData.teamSize,
        });

      if (error) throw error;

      toast({
        title: "Registration Submitted!",
        description: "We'll get back to you soon with more details.",
      });
      onOpenChange(false);
      setFormData({
        teamName: '',
        leaderName: '',
        email: '',
        phone: '',
        domain: '',
        teamSize: '',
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
            Register for Algothon – 2026
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Fill in your team details to participate in the hackathon
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 mt-3 sm:mt-4">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="teamName" className="text-foreground flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-primary" />
              Team Name
            </Label>
            <Input
              id="teamName"
              placeholder="Enter your team name"
              value={formData.teamName}
              onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="leaderName" className="text-foreground flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-primary" />
              Team Leader Name
            </Label>
            <Input
              id="leaderName"
              placeholder="Enter team leader's name"
              value={formData.leaderName}
              onChange={(e) => setFormData({ ...formData, leaderName: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="email" className="text-foreground flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-primary" />
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="phone" className="text-foreground flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="bg-background/50 border-border focus:border-primary text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label className="text-foreground text-sm">Preferred Domain</Label>
            <Select
              value={formData.domain}
              onValueChange={(value) => setFormData({ ...formData, domain: value })}
              required
            >
              <SelectTrigger className="bg-background/50 border-border focus:border-primary text-sm">
                <SelectValue placeholder="Select a domain" />
              </SelectTrigger>
              <SelectContent className="glass-card border-border">
                <SelectItem value="software">Software Edition</SelectItem>
                <SelectItem value="code-battle">Code Battle (AI / ML / Blockchain)</SelectItem>
                <SelectItem value="hardware">Hardware Edition</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label className="text-foreground text-sm">Team Size</Label>
            <Select
              value={formData.teamSize}
              onValueChange={(value) => setFormData({ ...formData, teamSize: value })}
              required
            >
              <SelectTrigger className="bg-background/50 border-border focus:border-primary text-sm">
                <SelectValue placeholder="Select team size" />
              </SelectTrigger>
              <SelectContent className="glass-card border-border">
                <SelectItem value="2">2 Members</SelectItem>
                <SelectItem value="3">3 Members</SelectItem>
                <SelectItem value="4">4 Members</SelectItem>
              </SelectContent>
            </Select>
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

export default RegistrationDialog;
