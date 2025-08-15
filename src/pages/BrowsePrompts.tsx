import React, { useState, useEffect, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { PromptCard } from '@/components/prompt-card';
import { PromptDialog } from '@/components/prompt-dialog';
import { PromptData } from '@/components/prompt-form';
import { Search, Filter, Grid, Sparkles } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const BrowsePrompts = () => {
  const [prompts, setPrompts] = useState<PromptData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchContent, setSearchContent] = useState('');
  const [creatorFilter, setCreatorFilter] = useState<string>('all');
  const [selectedPrompt, setSelectedPrompt] = useState<PromptData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const loadPrompts = async () => {
      try {
        const { data, error } = await supabase
          .from('prompts')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching prompts:', error);
          return;
        }

        // Transform data to match the PromptData interface expectations
        const transformedData: PromptData[] = data.map(prompt => ({
          id: prompt.id,
          name: prompt.name,
          content: prompt.content,
          specialty: prompt.specialty,
          effectiveness: prompt.effectiveness,
          creator: prompt.creator as 'Aaron' | 'Rahul' | 'Guest',
          guestName: prompt.guest_name || undefined,
          linkedin: prompt.linkedin,
          image: prompt.image_url || undefined,
          featured: prompt.featured,
          createdAt: prompt.created_at
        }));

        setPrompts(transformedData);
      } catch (error) {
        console.error('Failed to load prompts:', error);
      }
    };

    loadPrompts();
  }, []);

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesNameSearch = prompt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                               prompt.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesContentSearch = prompt.content.toLowerCase().includes(searchContent.toLowerCase());
      
      const matchesCreatorFilter = creatorFilter === 'all' || 
                                  (creatorFilter === 'Guest' ? prompt.creator !== 'Aaron' && prompt.creator !== 'Rahul' : prompt.creator === creatorFilter);

      return matchesNameSearch && matchesContentSearch && matchesCreatorFilter;
    });
  }, [prompts, searchTerm, searchContent, creatorFilter]);

  const featuredPrompts = filteredPrompts.filter(prompt => prompt.featured);
  const regularPrompts = filteredPrompts.filter(prompt => !prompt.featured);

  const handleViewPrompt = (prompt: PromptData) => {
    setSelectedPrompt(prompt);
    setIsDialogOpen(true);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSearchContent('');
    setCreatorFilter('all');
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-3 sm:mb-4">
            Browse Prompts - Prompt Townhall
          </h1>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Discover and explore our collection of powerful prompts. Find exactly what you need with our advanced search and filters.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-card backdrop-blur-sm rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 shadow-card border border-border/50">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-end">
            {/* Name/Specialty Search */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Search by Name/Specialty</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search prompts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>

            {/* Content Search */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Search by Content</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search content..."
                  value={searchContent}
                  onChange={(e) => setSearchContent(e.target.value)}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>

            {/* Creator Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Filter by Creator</label>
              <Select value={creatorFilter} onValueChange={setCreatorFilter}>
                <SelectTrigger className="bg-background/50">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Creators</SelectItem>
                  <SelectItem value="Aaron">Aaron</SelectItem>
                  <SelectItem value="Rahul">Rahul</SelectItem>
                  <SelectItem value="Guest">Guest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Clear Filters */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Button 
                variant="outline" 
                onClick={clearFilters}
                className="w-full sm:w-auto hover:bg-primary hover:text-primary-foreground transition-colors h-10"
              >
                Clear Filters
              </Button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Grid className="w-4 h-4" />
              Showing {filteredPrompts.length} of {prompts.length} prompts
            </span>
          </div>
        </div>

        {/* Results */}
        {filteredPrompts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No prompts found</h3>
            <p className="text-muted-foreground">
              {prompts.length === 0 
                ? "No prompts have been created yet. Be the first to create one!"
                : "Try adjusting your search criteria or filters."
              }
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Prompts */}
            {featuredPrompts.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                  Featured Prompts
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {featuredPrompts.map((prompt) => (
                    <PromptCard key={prompt.id} prompt={prompt} onView={handleViewPrompt} />
                  ))}
                </div>
              </div>
            )}

            {/* Regular Prompts */}
            {regularPrompts.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Grid className="w-6 h-6 text-primary" />
                  {featuredPrompts.length > 0 ? 'All Prompts' : 'Prompts'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {regularPrompts.map((prompt) => (
                    <PromptCard key={prompt.id} prompt={prompt} onView={handleViewPrompt} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        <PromptDialog 
          prompt={selectedPrompt}
          open={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
        />
      </div>
    </div>
  );
};

export default BrowsePrompts;