-- Create prompts table
CREATE TABLE public.prompts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  content TEXT NOT NULL,
  specialty TEXT NOT NULL,
  effectiveness INTEGER NOT NULL CHECK (effectiveness >= 1 AND effectiveness <= 10),
  creator TEXT NOT NULL CHECK (creator IN ('Aaron', 'Rahul', 'Guest')),
  guest_name TEXT,
  linkedin TEXT NOT NULL,
  image_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create passkeys table
CREATE TABLE public.passkeys (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  creator TEXT NOT NULL UNIQUE CHECK (creator IN ('Aaron', 'Rahul')),
  passkey TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Insert default passkeys
INSERT INTO public.passkeys (creator, passkey) VALUES 
  ('Aaron', 'aaron@972'),
  ('Rahul', 'rahul@101');

-- Enable RLS (but allow public access since no auth needed)
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.passkeys ENABLE ROW LEVEL SECURITY;

-- Create policies for public access
CREATE POLICY "Allow public read access to prompts" 
ON public.prompts 
FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert to prompts" 
ON public.prompts 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow public read access to passkeys" 
ON public.passkeys 
FOR SELECT 
USING (true);

-- Create storage bucket for prompt images
INSERT INTO storage.buckets (id, name, public) VALUES ('prompt-images', 'prompt-images', true);

-- Create storage policies for public access
CREATE POLICY "Allow public upload to prompt images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'prompt-images');

CREATE POLICY "Allow public view of prompt images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'prompt-images');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_prompts_updated_at
  BEFORE UPDATE ON public.prompts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();