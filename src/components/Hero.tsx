import { Phone, MapPin, FileText, Zap, Shield, Clock, Users, Award, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const highlights = [
    { icon: Zap, text: 'Fast Repairs' },
    { icon: Shield, text: 'Genuine Parts' },
    { icon: Clock, text: 'Same Day Service' },
  ];

  const stats = [
    { icon: Users, value: '5000+', label: 'Happy Customers' },
    { icon: Award, value: '10+', label: 'Years Experience' },
    { icon: ThumbsUp, value: '99%', label: 'Satisfaction Rate' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-glow opacity-50 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-glow opacity-30 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: 'linear-gradient(hsl(150 80% 45% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(150 80% 45% / 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in hover:scale-105 transition-transform duration-300">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Trusted by 5000+ Customers</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
            Your Trusted{' '}
            <span className="text-gradient">Mobile Sales</span>
            <br />& Repair Center
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Expert mobile repairs, genuine accessories, and top-quality electronics — all under one roof. Fast, reliable, and affordable.
          </p>

          {/* Highlights */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 cursor-default">
                <item.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <a href="tel:+918098960098">
              <Button variant="hero" size="lg" className="w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:shadow-glow">
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </a>
            <a href="#contact">
              <Button variant="glass" size="lg" className="w-full sm:w-auto transition-all duration-300 hover:scale-105">
                <MapPin className="w-5 h-5" />
                Visit Store
              </Button>
            </a>
            <a href="#services">
              <Button variant="outline" size="lg" className="w-full sm:w-auto transition-all duration-300 hover:scale-105">
                <FileText className="w-5 h-5" />
                Get Repair Quote
              </Button>
            </a>
          </div>

          {/* Service Pills */}
          <div className="mt-16 flex flex-wrap justify-center gap-3 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            {['Sales', 'Repair', 'IC Repair', 'Accessories', 'Computer Parts'].map((service, index) => (
              <span
                key={service}
                className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-pointer transform hover:scale-110"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                {service}
              </span>
            ))}
          </div>

          {/* Stats Section for Credibility */}
          <div className="mt-20 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.7s' }}>
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-4 rounded-xl glass hover:scale-105 transition-all duration-300"
              >
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="font-display text-2xl md:text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;