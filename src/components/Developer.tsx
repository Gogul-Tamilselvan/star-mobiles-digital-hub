import { Code, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const Developer = () => {
  return (
    <section className="py-16 bg-gradient-card border-t border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
            <Code className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Website by Professional Developer</span>
          </div>
          
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Need a <span className="text-gradient">Website</span> for Your Business?
          </h3>
          
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            This website was crafted by a professional web developer. Get a modern, mobile-friendly, 
            and SEO-optimized website for your business at affordable prices.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm">Modern Design</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm">Mobile Responsive</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm">SEO Optimized</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm">Fast Loading</span>
            </div>
          </div>
          
          <a 
            href="https://wa.me/918098960098?text=Hi! I saw the Star Mobiles website and I'm interested in getting a website for my business."
            target="_blank"
            rel="noopener noreferrer"
            className="animate-fade-in inline-block"
            style={{ animationDelay: '0.4s' }}
          >
            <Button 
              size="lg" 
              className="gap-2 bg-gradient-primary hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-glow"
            >
              Get Your Website Now
              <ExternalLink className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Developer;
