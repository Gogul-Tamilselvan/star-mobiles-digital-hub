import { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    device: '',
    issue: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "We'll get back to you within 30 minutes.",
    });
    setFormData({ name: '', phone: '', device: '', issue: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 80989 60098',
      link: 'tel:+918098960098',
      description: 'Available 10 AM - 9 PM',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+91 80989 60098',
      link: 'https://wa.me/918098960098',
      description: 'Quick response guaranteed',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'starmobilesvadaseri@gmail.com',
      link: 'mailto:starmobilesvadaseri@gmail.com',
      description: 'We reply within 24 hours',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Mon - Sat: 10 AM - 9 PM',
      link: null,
      description: 'Sunday: 11 AM - 6 PM',
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-glow opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 animate-fade-in">
            Contact Us
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a question or need a repair quote? We're here to help. Reach out to us through any channel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all duration-500">
              <h3 className="font-display text-2xl font-bold mb-6">
                Request a Repair Quote
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="transform transition-all duration-300 hover:translate-x-1">
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-secondary border-border focus:border-primary transition-all duration-300"
                  />
                </div>
                <div className="transform transition-all duration-300 hover:translate-x-1">
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-secondary border-border focus:border-primary transition-all duration-300"
                  />
                </div>
                <div className="transform transition-all duration-300 hover:translate-x-1">
                  <Input
                    placeholder="Device Model (e.g., iPhone 14, Samsung S23)"
                    value={formData.device}
                    onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                    required
                    className="bg-secondary border-border focus:border-primary transition-all duration-300"
                  />
                </div>
                <div className="transform transition-all duration-300 hover:translate-x-1">
                  <Textarea
                    placeholder="Describe the issue..."
                    value={formData.issue}
                    onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                    required
                    rows={4}
                    className="bg-secondary border-border focus:border-primary resize-none transition-all duration-300"
                  />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full transition-all duration-300 hover:scale-[1.02] hover:shadow-glow">
                  <Send className="w-5 h-5" />
                  Submit Request
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Info & Map */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group hover:scale-[1.02]"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-1">{info.title}</h4>
                      {info.link ? (
                        <a href={info.link} className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm">
                          {info.value}
                        </a>
                      ) : (
                        <span className="font-medium text-sm">{info.value}</span>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold mb-2">Visit Our Store</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Star Mobiles<br />
                    Vadaseri, Nagercoil<br />
                    Kanyakumari District<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-border h-[250px] relative bg-card hover:border-primary/30 transition-all duration-300">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d79.38288699835334!3d10.566980736449583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDM0JzAxLjEiTiA3OcKwMjInNTguNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;