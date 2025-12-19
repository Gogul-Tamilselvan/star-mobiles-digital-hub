import { Helmet } from 'react-helmet-async';
import { Phone, MapPin, Clock, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface SeoPageProps {
  title: string;
  description: string;
  keywords: string;
  heading: string;
  subheading: string;
  content: string[];
  features?: string[];
  relatedServices?: { title: string; url: string }[];
}

const SeoPageTemplate = ({
  title,
  description,
  keywords,
  heading,
  subheading,
  content,
  features = [],
  relatedServices = [],
}: SeoPageProps) => {
  return (
    <>
      <Helmet>
        <title>{title} | Star Mobiles Vadaseri</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <link rel="canonical" href={`https://starmobiles.com/${keywords.split(',')[0].trim().toLowerCase().replace(/\s+/g, '-')}`} />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 glass border-b border-border">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-display font-bold text-xl">Star Mobiles</span>
            </Link>
            <a href="tel:+918098960098">
              <Button variant="hero" size="sm" className="gap-2">
                <Phone className="w-4 h-4" />
                Call Now
              </Button>
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-dark" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-glow opacity-30 blur-3xl" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
                {heading.split(' ').map((word, i) => 
                  i === 0 ? <span key={i} className="text-gradient">{word} </span> : word + ' '
                )}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                {subheading}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <a href="tel:+918098960098">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    <Phone className="w-5 h-5" />
                    Call: 80989 60098
                  </Button>
                </a>
                <a href="https://wa.me/918098960098" target="_blank" rel="noopener noreferrer">
                  <Button variant="glass" size="lg" className="w-full sm:w-auto">
                    <MapPin className="w-5 h-5" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-invert max-w-none">
                {content.map((paragraph, index) => (
                  <p key={index} className="text-muted-foreground leading-relaxed mb-6 text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Features */}
              {features.length > 0 && (
                <div className="mt-12 grid md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div 
                      key={index} 
                      className="flex items-start gap-3 p-4 rounded-xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300"
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-gradient-card border-t border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Visit <span className="text-gradient">Star Mobiles</span> Today
              </h2>
              <p className="text-muted-foreground mb-6">
                1st floor, Indian Bank, Main Bus Stand, Vadaseri South, Tamil Nadu 614905
              </p>
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Mon-Sat: 9AM - 9PM</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>80989 60098</span>
                </div>
              </div>
              <a href="tel:+918098960098">
                <Button variant="hero" size="lg">
                  Get Service Now
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <h3 className="font-display text-xl font-bold mb-6 text-center">Related Services</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {relatedServices.map((service, index) => (
                  <Link
                    key={index}
                    to={service.url}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="py-8 border-t border-border">
          <div className="container mx-auto px-4 text-center">
            <Link to="/" className="text-primary hover:underline">
              ← Back to Home
            </Link>
            <p className="text-muted-foreground text-sm mt-4">
              © 2024 Star Mobiles. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default SeoPageTemplate;
