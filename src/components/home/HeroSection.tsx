import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Camera, MapPin, Search, ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-fade-in">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">Civic GeoTech Initiative</span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up text-balance" style={{ animationDelay: '0.1s' }}>
            Report Illegal Waste{' '}
            <span className="gradient-primary bg-clip-text text-transparent">Dumping</span>{' '}
            in Your Area
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Help keep our city clean. No login required. Simply snap a photo, share the location, and we'll handle the rest.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/report">
              <Button variant="hero" size="xl" className="gap-2 w-full sm:w-auto">
                <Camera className="h-5 w-5" />
                Report Waste Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/track">
              <Button variant="outline" size="xl" className="gap-2 w-full sm:w-auto">
                <Search className="h-5 w-5" />
                Track Your Complaint
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto mt-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { value: '2,500+', label: 'Reports Filed' },
            { value: '89%', label: 'Resolution Rate' },
            { value: '24hr', label: 'Avg Response Time' },
            { value: '150+', label: 'Hotspots Identified' },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-4 md:p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="font-display text-2xl md:text-3xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
