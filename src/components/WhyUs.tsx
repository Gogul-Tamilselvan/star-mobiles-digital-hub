import { Users, Clock, Shield, Banknote, Award, HeartHandshake } from 'lucide-react';

const WhyUs = () => {
  const reasons = [
    {
      icon: Users,
      title: 'Skilled Technicians',
      description: 'Our certified experts have years of experience handling all types of mobile and electronics repairs.',
    },
    {
      icon: Clock,
      title: 'Fast Service',
      description: 'Most repairs completed within 1-2 hours. Same-day service for common issues.',
    },
    {
      icon: Shield,
      title: 'Genuine Parts',
      description: 'We use only original and high-quality replacement parts for lasting repairs.',
    },
    {
      icon: Banknote,
      title: 'Affordable Pricing',
      description: 'Competitive prices with no hidden charges. Free diagnosis for all devices.',
    },
    {
      icon: Award,
      title: 'Service Warranty',
      description: 'All our repairs come with warranty coverage for your peace of mind.',
    },
    {
      icon: HeartHandshake,
      title: 'Customer First',
      description: '5000+ satisfied customers. We prioritize quality and customer satisfaction.',
    },
  ];

  const stats = [
    { value: '5000+', label: 'Happy Customers' },
    { value: '10+', label: 'Years Experience' },
    { value: '50K+', label: 'Repairs Done' },
    { value: '99%', label: 'Satisfaction Rate' },
  ];

  return (
    <section id="why-us" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-glow opacity-30 blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            The <span className="text-gradient">Star Mobiles</span> Difference
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're not just a repair shop — we're your trusted technology partner committed to excellence.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl glass hover:shadow-glow transition-all duration-300"
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group flex gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
