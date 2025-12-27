import { Globe, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const channels = [
  {
    icon: Globe,
    title: 'Web Upload',
    description: 'Use our website to upload images and share location. Quick and easy.',
    action: { label: 'Report Now', href: '/report' },
    highlight: true,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    description: 'Send image + location to our WhatsApp number. Get instant confirmation.',
    action: { label: '+91 98765 43210', href: 'https://wa.me/919876543210' },
    highlight: false,
  },
  {
    icon: Phone,
    title: 'IVR Helpline',
    description: 'Call our toll-free number. Describe the location in Tamil or English.',
    action: { label: '1800-123-4567', href: 'tel:18001234567' },
    highlight: false,
  },
];

export function ReportChannels() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Multiple Ways to Report
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the channel that works best for you. No login required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {channels.map((channel, index) => (
            <div
              key={index}
              className={`rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                channel.highlight
                  ? 'gradient-primary text-primary-foreground shadow-lg'
                  : 'glass-card hover:shadow-lg'
              }`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                  channel.highlight ? 'bg-white/20' : 'bg-primary/10'
                }`}
              >
                <channel.icon
                  className={`h-7 w-7 ${channel.highlight ? 'text-primary-foreground' : 'text-primary'}`}
                />
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-xl mb-2">{channel.title}</h3>
              <p
                className={`text-sm mb-4 ${
                  channel.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'
                }`}
              >
                {channel.description}
              </p>

              {/* Action */}
              {channel.highlight ? (
                <Link to={channel.action.href}>
                  <Button variant="glass" size="lg" className="w-full gap-2 bg-white/20 hover:bg-white/30 text-primary-foreground border-0">
                    {channel.action.label}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <a href={channel.action.href} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" className="w-full">
                    {channel.action.label}
                  </Button>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
