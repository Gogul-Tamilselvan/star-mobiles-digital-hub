import { 
  Smartphone, 
  Monitor, 
  Cpu, 
  Wrench, 
  Battery, 
  Wifi,
  Camera,
  Volume2,
  Zap,
  HardDrive
} from 'lucide-react';
import storeInteriorImage from '@/assets/store-interior.jpg';

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'Screen Repair',
      description: 'Cracked or broken screen? We fix all phone models with original quality displays.',
    },
    {
      icon: Battery,
      title: 'Battery Replacement',
      description: 'Restore your phone\'s battery life with genuine replacement batteries.',
    },
    {
      icon: Zap,
      title: 'Charging Port Fix',
      description: 'Not charging? We repair and replace charging ports for all devices.',
    },
    {
      icon: Cpu,
      title: 'IC Repair',
      description: 'Expert motherboard and IC level repairs for complex hardware issues.',
    },
    {
      icon: HardDrive,
      title: 'Software Issues',
      description: 'OS crashes, boot loops, virus removal, and software optimization.',
    },
    {
      icon: Camera,
      title: 'Camera Repair',
      description: 'Front and back camera replacement and repair services.',
    },
    {
      icon: Volume2,
      title: 'Speaker & Mic Fix',
      description: 'Audio issues? We repair speakers, microphones, and earpiece.',
    },
    {
      icon: Monitor,
      title: 'Laptop Service',
      description: 'Complete laptop and computer repair, upgrade, and maintenance.',
    },
    {
      icon: Wifi,
      title: 'Network Issues',
      description: 'WiFi, Bluetooth, and cellular network problem diagnosis and repair.',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-glow opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 animate-fade-in">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Expert Repair <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            From simple screen replacements to complex motherboard repairs, our skilled technicians handle it all with precision and care.
          </p>
        </div>

        {/* Store Image */}
        <div className="mb-16 relative rounded-2xl overflow-hidden max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="absolute inset-0 bg-gradient-glow opacity-30 blur-xl" />
          <img 
            src={storeInteriorImage} 
            alt="Star Mobiles store interior with modern display cases" 
            className="w-full h-64 md:h-80 object-cover rounded-2xl border border-primary/20 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-center">
            <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium">
              ✨ Visit Our Modern Store
            </span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-glow cursor-pointer hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* All Brands Banner */}
        <div className="mt-16 p-8 rounded-2xl glass text-center hover:shadow-glow transition-all duration-500">
          <h3 className="font-display text-xl md:text-2xl font-semibold mb-2">
            We Service <span className="text-gradient">All Major Brands</span>
          </h3>
          <p className="text-muted-foreground mb-6">
            Apple • Samsung • OnePlus • Xiaomi • Oppo • Vivo • Realme • Motorola • Nokia & More
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Wrench className="w-8 h-8 text-primary/50" />
            <span className="text-muted-foreground">Professional repairs with warranty</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
