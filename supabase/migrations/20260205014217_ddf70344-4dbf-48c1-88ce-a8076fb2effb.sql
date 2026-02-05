-- Create hackathon registrations table (Algothon)
CREATE TABLE public.hackathon_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_name TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  domain TEXT NOT NULL,
  team_size TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create events registrations table (Algotron)
CREATE TABLE public.event_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  participant_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  department TEXT NOT NULL,
  year TEXT NOT NULL,
  selected_events TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.hackathon_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;

-- Create policies for public insert (anyone can register)
CREATE POLICY "Anyone can register for hackathon" 
ON public.hackathon_registrations 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can register for events" 
ON public.event_registrations 
FOR INSERT 
WITH CHECK (true);

-- Admin can view all registrations (for future admin panel)
CREATE POLICY "Admins can view hackathon registrations" 
ON public.hackathon_registrations 
FOR SELECT 
USING (false);

CREATE POLICY "Admins can view event registrations" 
ON public.event_registrations 
FOR SELECT 
USING (false);