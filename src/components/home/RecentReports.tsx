import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockComplaints, getStatusColor, getStatusLabel } from '@/data/mockComplaints';
import { formatDistanceToNow } from 'date-fns';

export function RecentReports() {
  const recentComplaints = mockComplaints.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Recent Reports
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              See the latest waste dumping reports from your community.
            </p>
          </div>
          <Link to="/map" className="mt-4 md:mt-0">
            <Button variant="outline" className="gap-2">
              View All on Map
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="glass-card rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={complaint.images.reported}
                  alt={`Report ${complaint.id}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant={getStatusColor(complaint.status)}>
                    {getStatusLabel(complaint.status)}
                  </Badge>
                </div>
                {complaint.isHotspot && (
                  <div className="absolute top-3 right-3">
                    <Badge variant="destructive" className="animate-pulse-slow">
                      Hotspot
                    </Badge>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="truncate">{complaint.location.landmark}</span>
                </div>
                <p className="text-sm text-foreground font-medium line-clamp-2 mb-3">
                  {complaint.description}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{formatDistanceToNow(complaint.reportedAt, { addSuffix: true })}</span>
                  </div>
                  <span className="font-mono">{complaint.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
