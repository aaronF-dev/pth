import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, ExternalLink, Crown, Calendar, User, Eye } from 'lucide-react';
import { PromptData } from './prompt-form';

interface PromptCardProps {
  prompt: PromptData;
  onView?: (prompt: PromptData) => void;
}

export function PromptCard({ prompt, onView }: PromptCardProps) {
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

  const handleLinkedInClick = () => {
    window.open(prompt.linkedin, '_blank');
  };

  return (
    <Card className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-border/50 overflow-hidden">
      {prompt.featured && (
        <div className="bg-gradient-primary text-white p-2 flex items-center justify-center gap-2 text-sm font-medium">
          <Crown className="w-4 h-4" />
          Featured Prompt
        </div>
      )}
      
      {prompt.image && (
        <div className="w-full h-40 sm:h-48 overflow-hidden">
          <img 
            src={prompt.image} 
            alt={prompt.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {prompt.name}
          </CardTitle>
          <div className="flex items-center gap-1 ml-2">
            <Star className={`w-4 h-4 ${getEffectivenessColor(prompt.effectiveness)} fill-current`} />
            <span className={`text-sm font-medium ${getEffectivenessColor(prompt.effectiveness)}`}>
              {prompt.effectiveness}/10
            </span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge variant="secondary" className="text-xs">
            {prompt.specialty}
          </Badge>
          <Badge 
            variant={prompt.creator === 'Guest' ? 'outline' : 'default'} 
            className="text-xs"
          >
            <User className="w-3 h-3 mr-1" />
            {getCreatorDisplay()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {prompt.content}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            {new Date(prompt.createdAt).toLocaleDateString()}
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-2">
            {onView && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView(prompt)}
                className="w-full sm:w-auto hover:bg-primary hover:text-primary-foreground transition-colors h-9"
              >
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLinkedInClick}
              className="w-full sm:w-auto hover:bg-primary hover:text-primary-foreground transition-colors h-9"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              LinkedIn
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}