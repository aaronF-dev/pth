import { PromptForm } from '@/components/prompt-form';

const CreatePrompt = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-3 sm:mb-4">
            Prompt Base
          </h1>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Create and share powerful prompts with the community. Build your prompt library and discover what works best.
          </p>
        </div>
        
        <PromptForm />
      </div>
    </div>
  );
};

export default CreatePrompt;