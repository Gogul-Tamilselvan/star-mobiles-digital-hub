import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: 'Murugan Selvam',
      role: 'Business Owner',
      content: 'Amazing service! Got my iPhone screen replaced in just 45 minutes. The quality is excellent and the price was very reasonable.',
      rating: 5,
    },
    {
      name: 'Lakshmi Priya',
      role: 'Student',
      content: 'Star Mobiles saved my phone when others said it was beyond repair. Their IC repair service is top-notch. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Karthikeyan Raja',
      role: 'IT Professional',
      content: 'Great collection of accessories and computer parts. The staff is knowledgeable and helped me choose the right RAM upgrade.',
      rating: 5,
    },
    {
      name: 'Anitha Devi',
      role: 'Teacher',
      content: 'Very professional service. They diagnosed my phone issue correctly and fixed it at a fair price. Will definitely come back.',
      rating: 5,
    },
    {
      name: 'Senthil Kumar',
      role: 'Shop Owner',
      content: 'Best mobile repair shop in the area. Fast service, genuine parts, and honest pricing. I always recommend them to my friends.',
      rating: 5,
    },
    {
      name: 'Revathi Sundaram',
      role: 'Homemaker',
      content: 'Excellent customer service! They explained everything clearly and my phone works like new. Thank you Star Mobiles!',
      rating: 5,
    },
    {
      name: 'Arun Prakash',
      role: 'Software Engineer',
      content: 'Quick turnaround time for my Samsung repair. They were transparent about the issue and cost. Highly professional team!',
      rating: 5,
    },
    {
      name: 'Kavitha Rajan',
      role: 'Bank Employee',
      content: 'I bought a refurbished phone from here and it works perfectly. Great value for money and trustworthy service.',
      rating: 5,
    },
    {
      name: 'Vijayakumar Natarajan',
      role: 'Entrepreneur',
      content: 'Been coming here for 3 years. They handle all my business phones and never disappoint. Reliable and affordable!',
      rating: 5,
    },
  ];

  const itemsPerView = 2;
  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, maxIndex]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="py-20 md:py-32 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 animate-fade-in">
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            What Our <span className="text-gradient">Customers</span> Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it — hear from our satisfied customers.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slider Container */}
          <div className="overflow-hidden px-2">
            <div 
              className="flex transition-transform duration-500 ease-out gap-6"
              style={{ transform: `translateX(calc(-${currentIndex * (100 / itemsPerView)}% - ${currentIndex * 12}px))` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group flex-shrink-0 w-full md:w-[calc(50%-12px)]"
                >
                  {/* Quote Icon */}
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors duration-300" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary transition-transform duration-300 hover:scale-110" />
                    ))}
                  </div>
                  
                  {/* Content */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold transition-transform duration-300 group-hover:scale-110">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'w-8 bg-primary' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;