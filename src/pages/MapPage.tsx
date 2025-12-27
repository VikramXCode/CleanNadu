import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, List, Filter, AlertTriangle, Clock } from 'lucide-react';
import { mockComplaints, getStatusColor, getStatusLabel } from '@/data/mockComplaints';
import { formatDistanceToNow } from 'date-fns';
import { Complaint } from '@/types/complaint';

export default function MapPage() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [view, setView] = useState<'map' | 'list'>('map');

  const filteredComplaints = useMemo(() => {
    if (statusFilter === 'all') return mockComplaints;
    return mockComplaints.filter(c => c.status === statusFilter);
  }, [statusFilter]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-card border-b border-border px-4 py-3">
          <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reports</SelectItem>
                  <SelectItem value="reported">Reported</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">
                {filteredComplaints.length} reports
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={view === 'map' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setView('map')}
              >
                <MapPin className="h-4 w-4 mr-1" />
                Map
              </Button>
              <Button
                variant={view === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setView('list')}
              >
                <List className="h-4 w-4 mr-1" />
                List
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 relative">
          {view === 'map' ? (
            <div className="h-full min-h-[500px] relative">
              {/* Map Placeholder */}
              <div className="absolute inset-0 bg-secondary/50 flex items-center justify-center">
                <div className="text-center max-w-md px-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground mb-4">
                    Connect a map provider (Mapbox/Google Maps) to display complaint locations on an interactive map.
                  </p>
                  <div className="glass-card rounded-xl p-4">
                    <p className="text-sm text-muted-foreground mb-2">Preview: {filteredComplaints.length} locations would be shown</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {filteredComplaints.map(c => (
                        <Badge key={c.id} variant={getStatusColor(c.status)} className="cursor-pointer" onClick={() => setSelectedComplaint(c)}>
                          {c.location.landmark?.split(' ').slice(0, 2).join(' ')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Complaint Panel */}
              {selectedComplaint && (
                <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 glass-card rounded-xl p-4 shadow-lg animate-slide-in-right">
                  <button
                    className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
                    onClick={() => setSelectedComplaint(null)}
                  >
                    ×
                  </button>
                  <div className="flex items-start gap-3">
                    <img
                      src={selectedComplaint.images.reported}
                      alt="Waste"
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <Badge variant={getStatusColor(selectedComplaint.status)} className="mb-2">
                        {getStatusLabel(selectedComplaint.status)}
                      </Badge>
                      <p className="text-sm font-medium truncate">{selectedComplaint.location.landmark}</p>
                      <p className="text-xs text-muted-foreground">{selectedComplaint.id}</p>
                    </div>
                  </div>
                  {selectedComplaint.isHotspot && (
                    <div className="flex items-center gap-2 mt-3 p-2 bg-destructive/10 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span className="text-xs text-destructive font-medium">Illegal Dumping Hotspot</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="container mx-auto px-4 py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredComplaints.map(complaint => (
                  <div
                    key={complaint.id}
                    className="glass-card rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setSelectedComplaint(complaint)}
                  >
                    <div className="relative aspect-video">
                      <img
                        src={complaint.images.reported}
                        alt={`Report ${complaint.id}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant={getStatusColor(complaint.status)}>
                          {getStatusLabel(complaint.status)}
                        </Badge>
                      </div>
                      {complaint.isHotspot && (
                        <div className="absolute top-3 right-3">
                          <Badge variant="destructive">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Hotspot
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                        <MapPin className="h-3.5 w-3.5" />
                        <span className="truncate">{complaint.location.landmark}</span>
                      </div>
                      <p className="text-sm font-medium line-clamp-2 mb-2">
                        {complaint.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDistanceToNow(complaint.reportedAt, { addSuffix: true })}
                        </div>
                        <span className="font-mono">{complaint.id}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
