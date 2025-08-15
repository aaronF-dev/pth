import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Copy, MessageSquare, Sparkles, ArrowRight, CheckCircle, Linkedin } from 'lucide-react';

const HowToUse = () => {
  const steps = [
    {
      icon: Copy,
      title: "Copy the Prompt",
      description: "Browse our collection and copy the prompt that matches your needs.",
      badge: "Step 1",
      color: "bg-blue-500"
    },
    {
      icon: MessageSquare,
      title: "Open Your LLM",
      description: "Start a new chat session in your preferred AI model (ChatGPT, Claude, Gemini, etc.).",
      badge: "Step 2", 
      color: "bg-green-500"
    },
    {
      icon: Sparkles,
      title: "Paste & Customize",
      description: "Paste the prompt and adjust any placeholders or variables to fit your specific use case.",
      badge: "Step 3",
      color: "bg-purple-500"
    },
    {
      icon: CheckCircle,
      title: "Get Results",
      description: "Send the prompt and enjoy high-quality, structured responses from your AI model.",
      badge: "Step 4",
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-6">
            How to Use Prompt Townhall
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Learn how to effectively use our prompts with any AI language model to get better, more consistent results.
          </p>
        </div>

        {/* Creators Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-primary/5 border border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Meet Our Creators</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center p-4 bg-card/50 rounded-lg border border-border/20">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-primary/20">
                    <img 
                      src="/lovable-uploads/b6b77d29-7562-484a-b155-3c7917951ca4.png" 
                      alt="Aaron's Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Aaron</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Expert prompt engineer creating high-quality AI prompts for various use cases.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open('https://www.linkedin.com/in/aaronfrndz-inc/', '_blank')}
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn Profile
                  </Button>
                </div>
                <div className="text-center p-4 bg-card/50 rounded-lg border border-border/20">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-primary/20">
                    <img 
                      src="/lovable-uploads/832aea7a-d82d-4a84-a939-238f9bd4d765.png" 
                      alt="Rahul's Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Rahul</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Specialized in crafting effective prompts for productivity and business applications.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open('https://www.linkedin.com/in/rahuldesai101/', '_blank')}
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto space-y-8">
          {steps.map((step, index) => (
            <Card key={index} className="bg-gradient-card shadow-card border border-border/50 hover:shadow-elevated transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {step.badge}
                      </Badge>
                      <CardTitle className="text-xl">{step.title}</CardTitle>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-lg leading-relaxed ml-16">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="bg-gradient-primary/5 border border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                Pro Tips for Better Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Customize Variables</h4>
                  <p className="text-sm text-muted-foreground">
                    Replace placeholders like [TOPIC] or [STYLE] with your specific requirements for more targeted results.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Use Context</h4>
                  <p className="text-sm text-muted-foreground">
                    Provide relevant background information before using the prompt for more accurate responses.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Iterate</h4>
                  <p className="text-sm text-muted-foreground">
                    Don't hesitate to refine the prompt based on the initial results to get exactly what you need.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Save Favorites</h4>
                  <p className="text-sm text-muted-foreground">
                    Keep track of prompts that work well for you and rate them to help the community.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HowToUse;