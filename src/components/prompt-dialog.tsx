import React, { useState } from 'react';
import { PromptCard } from '@/components/prompt-card';
import { PromptData } from '@/components/prompt-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, Star, ExternalLink, Crown, Calendar, User, X, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PromptDialogProps {
  prompt: PromptData | null;
  open: boolean;
  onClose: () => void;
}

export function PromptDialog({ prompt, open, onClose }: PromptDialogProps) {
  const { toast } = useToast();

  if (!prompt) return null;

  const getCreatorDisplay = () => {
    if (prompt.creator === 'Guest') {
      return prompt.guestName || 'Guest';
    }
    return prompt.creator;
  };

  const getEffectivenessColor = (effectiveness: number) => {
    if (effectiveness >= 8) return 'text-green-600';
    if (effectiveness >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt.content);
    toast({ title: "Success", description: "Prompt copied to clipboard!" });
  };

  const handleLinkedInClick = () => {
    window.open(prompt.linkedin, '_blank');
  };

  const handleDownloadImage = () => {
    if (!prompt.image) return;
    
    const link = document.createElement('a');
    link.href = prompt.image;
    link.download = `${prompt.name}-image.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({ title: "Success", description: "Image download started!" });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] sm:max-h-[80vh] overflow-y-auto mx-3 sm:mx-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 pr-6 sm:pr-8 leading-tight">
                {prompt.name}
              </DialogTitle>
              {prompt.featured && (
                <Badge className="bg-gradient-primary text-white mb-2">
                  <Crown className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>
        
        <div className="space-y-4 sm:space-y-6">
          {prompt.image && (
            <div className="relative w-full h-48 sm:h-64 overflow-hidden rounded-lg">
              <img 
                src={prompt.image} 
                alt={prompt.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadImage}
                className="absolute top-2 right-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">
              {prompt.specialty}
            </Badge>
            <Badge variant={prompt.creator === 'Guest' ? 'outline' : 'default'}>
              <User className="w-3 h-3 mr-1" />
              {getCreatorDisplay()}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className={`w-4 h-4 ${getEffectivenessColor(prompt.effectiveness)} fill-current`} />
              <span className={`text-sm font-medium ${getEffectivenessColor(prompt.effectiveness)}`}>
                {prompt.effectiveness}/10
              </span>
            </div>
          </div>

          <div className="bg-gradient-card p-3 sm:p-4 rounded-lg border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm sm:text-base">Prompt Content</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyPrompt}
                className="hover:bg-primary hover:text-primary-foreground transition-colors h-8 px-2 sm:h-9 sm:px-3"
              >
                <Copy className="w-3 h-3 sm:mr-1" />
                <span className="hidden sm:inline">Copy</span>
              </Button>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {prompt.content}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 pt-4 border-t border-border/50">
            <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              Created {new Date(prompt.createdAt).toLocaleDateString()}
            </div>
            
            <Button
              variant="outline"
              onClick={handleLinkedInClick}
              className="hover:bg-primary hover:text-primary-foreground transition-colors h-8 sm:h-9 text-xs sm:text-sm"
            >
              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">View LinkedIn Profile</span>
              <span className="sm:hidden">LinkedIn</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}