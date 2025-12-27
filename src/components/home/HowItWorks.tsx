import { Camera, MapPin, CheckCircle, Bell } from 'lucide-react';

const steps = [
  {
    icon: Camera,
    title: 'Capture Evidence',
    description: 'Take a photo of the illegal waste dumping site using your phone camera.',
  },
  {
    icon: MapPin,
    title: 'Share Location',
    description: 'Allow GPS access or describe the landmark. We\'ll pinpoint the exact spot.',
  },
  {
    icon: CheckCircle,
    title: 'AI Verification',
    description: 'Our AI analyzes the image to confirm waste type and assess severity.',
  },
  {
    icon: Bell,
    title: 'Get Updates',
    description: 'Receive status updates via SMS, WhatsApp, or email until resolved.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, fast, and effective. Report illegal dumping in four easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-border" />
              )}
              
              <div className="glass-card rounded-xl p-6 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1 h-full">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground shadow-md">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                
                {/* Content */}
                <h3 className="font-display font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
