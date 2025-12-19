import { Smartphone, Headphones, Cable, Shield, Monitor, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Products = () => {
  const categories = [
    {
      icon: Smartphone,
      title: 'Mobile Phones',
      description: 'Latest Android & iPhones',
      items: ['Samsung Galaxy', 'iPhone Series', 'OnePlus', 'Xiaomi', 'Oppo', 'Vivo'],
      color: 'from-emerald-500/20 to-teal-500/20',
    },
    {
      icon: Headphones,
      title: 'Accessories',
      description: 'Premium mobile accessories',
      items: ['Earphones & TWS', 'Chargers', 'Cables', 'Power Banks', 'Phone Cases', 'Screen Guards'],
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: Monitor,
      title: 'Computer Parts',
      description: 'Quality PC components',
      items: ['RAM Modules', 'Hard Drives', 'SSDs', 'Graphics Cards', 'Keyboards', 'Monitors'],
      color: 'from-purple-500/20 to-pink-500/20',
    },
  ];

  const featuredProducts = [
    { name: 'Original Chargers', price: 'From ₹299', icon: Cable },
    { name: 'Screen Protectors', price: 'From ₹99', icon: Shield },
    { name: 'TWS Earbuds', price: 'From ₹499', icon: Headphones },
    { name: 'RAM Upgrade', price: 'From ₹999', icon: Cpu },
  ];

  return (
    <section id="products" className="py-20 md:py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Quality <span className="text-gradient">Products</span> You Can Trust
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From the latest smartphones to essential accessories and computer parts — we've got everything you need.
          </p>
        </div>

        {/* Product Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-500"
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative p-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="font-display text-2xl font-bold mb-2">{category.title}</h3>
                <p className="text-muted-foreground mb-6">{category.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <Button variant="glass" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                  View Products
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Products */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredProducts.map((product, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-glow transition-all duration-300 text-center group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <product.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-1">{product.name}</h4>
              <p className="text-primary font-bold">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
