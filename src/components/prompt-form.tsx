import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { FileUpload } from '@/components/ui/file-upload';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { Sparkles, Save, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export interface PromptData {
  id: string;
  name: string;
  content: string;
  specialty: string;
  effectiveness: number;
  creator: 'Aaron' | 'Rahul' | 'Guest';
  guestName?: string;
  linkedin: string;
  image?: string;
  featured: boolean;
  createdAt: string;
}

// Passkeys are now stored in Supabase

const formSchema = z.object({
  name: z.string().min(1, 'Prompt name is required'),
  content: z.string().min(1, 'Prompt content is required'),
  specialty: z.string().min(1, 'Specialty is required'),
  effectiveness: z.number().min(1).max(10),
  creator: z.enum(['Aaron', 'Rahul', 'Guest'], {
    required_error: 'Creator is required'
  }),
  guestName: z.string().optional(),
  linkedin: z.string().min(1, 'LinkedIn is required'),
  featured: z.boolean().default(false)
}).refine((data) => {
  if (data.creator === 'Guest' && !data.guestName?.trim()) {
    return false;
  }
  return true;
}, {
  message: 'Guest name is required when creator is Guest',
  path: ['guestName']
});

type FormData = z.infer<typeof formSchema>;

export function PromptForm() {
  const { toast } = useToast();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [passkey, setPasskey] = useState('');
  const [showPasskeyDialog, setShowPasskeyDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      content: '',
      specialty: '',
      effectiveness: 5,
      creator: undefined,
      guestName: '',
      linkedin: '',
      featured: false
    }
  });

  const watchCreator = form.watch('creator');

  const handleCreatorChange = (value: string) => {
    form.setValue('creator', value as 'Aaron' | 'Rahul' | 'Guest');
    if (value === 'Aaron') {
      form.setValue('linkedin', 'https://www.linkedin.com/in/aaronfrndz-inc/');
    } else if (value === 'Rahul') {
      form.setValue('linkedin', 'https://www.linkedin.com/in/rahuldesai101/');
    } else {
      form.setValue('linkedin', '');
    }
    if (value !== 'Guest') {
      form.setValue('guestName', '');
    }
  };

  const handleImageChange = (file: File | null, preview: string | null) => {
    setImageFile(file);
    setImagePreview(preview);
  };

  const onSubmit = (data: FormData) => {
    if ((data.creator === 'Aaron' || data.creator === 'Rahul')) {
      setShowPasskeyDialog(true);
      return;
    }
    savePrompt(data);
  };

  const handlePasskeySubmit = async () => {
    const data = form.getValues();
    
    try {
      const { data: passkeyData, error } = await supabase
        .from('passkeys')
        .select('passkey')
        .eq('creator', data.creator)
        .single();

      if (error || passkeyData.passkey !== passkey) {
        toast({ title: "Error", description: "Invalid passkey", variant: "destructive" });
        return;
      }

      setShowPasskeyDialog(false);
      setPasskey('');
      await savePrompt(data);
    } catch (error) {
      toast({ title: "Error", description: "Failed to verify passkey", variant: "destructive" });
    }
  };

  const savePrompt = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      let imageUrl = null;

      // Upload image if provided
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}.${fileExt}`;
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('prompt-images')
          .upload(fileName, imageFile);

        if (uploadError) {
          throw new Error('Failed to upload image');
        }

        // Get public URL
        const { data: urlData } = supabase.storage
          .from('prompt-images')
          .getPublicUrl(fileName);
        
        imageUrl = urlData.publicUrl;
      }

      // Save prompt to database
      const { error } = await supabase
        .from('prompts')
        .insert({
          name: data.name,
          content: data.content,
          specialty: data.specialty,
          effectiveness: data.effectiveness,
          creator: data.creator,
          guest_name: data.creator === 'Guest' ? data.guestName : null,
          linkedin: data.linkedin,
          image_url: imageUrl,
          featured: data.featured
        });

      if (error) {
        throw new Error('Failed to save prompt');
      }

      toast({ title: "Success", description: "Prompt saved successfully!" });
      
      // Reset form
      form.reset();
      setImageFile(null);
      setImagePreview(null);
    } catch (error) {
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Failed to save prompt", 
        variant: "destructive" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-gradient-card shadow-card">
      <CardHeader className="text-center px-4 sm:px-6">
        <CardTitle className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          <span className="hidden sm:inline">Create New Prompt - Prompt Townhall</span>
          <span className="sm:hidden">Create New Prompt</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prompt Name *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter prompt name..."
                      className="bg-background/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prompt Content *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter your prompt content..."
                      rows={4}
                      className="bg-background/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="specialty"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Specialty *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Writing, Coding, Marketing..."
                      className="bg-background/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="effectiveness"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Effectiveness: {field.value}/10</FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value]}
                      onValueChange={(value) => field.onChange(value[0])}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="creator"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prompt Creator *</FormLabel>
                  <Select onValueChange={handleCreatorChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-background/50">
                        <SelectValue placeholder="Select creator..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Aaron">Aaron</SelectItem>
                      <SelectItem value="Rahul">Rahul</SelectItem>
                      <SelectItem value="Guest">Guest (Enter Your Name)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {watchCreator === 'Guest' && (
              <FormField
                control={form.control}
                name="guestName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your name..."
                        className="bg-background/50"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="linkedin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="LinkedIn URL..."
                      className="bg-background/50"
                      disabled={watchCreator === 'Aaron' || watchCreator === 'Rahul'}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <Label>Prompt Image</Label>
              <FileUpload 
                onImageChange={handleImageChange} 
                preview={imagePreview} 
                userType={watchCreator}
              />
            </div>

            {(watchCreator === 'Aaron' || watchCreator === 'Rahul') && (
              <FormField
                control={form.control}
                name="featured"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center space-x-2 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <FormControl>
                        <input
                          type="checkbox"
                          id="featured"
                          checked={field.value}
                          onChange={field.onChange}
                          className="w-4 h-4"
                        />
                      </FormControl>
                      <Label htmlFor="featured" className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-primary" />
                        Featured Prompt (Creator Only)
                      </Label>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <Button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-primary hover:shadow-primary transition-all duration-300 h-12 text-base"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSubmitting ? 'Saving...' : 'Save Prompt'}
            </Button>
          </form>
        </Form>

        <Dialog open={showPasskeyDialog} onOpenChange={setShowPasskeyDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Creator Authentication
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Label htmlFor="passkey">Enter Passkey</Label>
              <Input
                id="passkey"
                type="password"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                placeholder="Enter passkey..."
                onKeyDown={(e) => e.key === 'Enter' && handlePasskeySubmit()}
              />
              <Button onClick={handlePasskeySubmit} className="w-full">
                Authenticate
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}