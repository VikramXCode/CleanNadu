import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Clock, CheckCircle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { mockComplaints, getStatusColor, getStatusLabel } from '@/data/mockComplaints';
import { format } from 'date-fns';
import { useSearchParams } from 'react-router-dom';
import { Complaint } from '@/types/complaint';

export default function TrackPage() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || '';
  
  const [complaintId, setComplaintId] = useState(initialId);
  const [isSearching, setIsSearching] = useState(false);
  const [complaint, setComplaint] = useState<Complaint | null>(
    initialId ? mockComplaints.find(c => c.id === initialId) || null : null
  );
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintId.trim()) return;

    setIsSearching(true);
    setNotFound(false);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const found = mockComplaints.find(
      c => c.id.toLowerCase() === complaintId.trim().toLowerCase()
    );
    
    if (found) {
      setComplaint(found);
    } else {
      setComplaint(null);
      setNotFound(true);
    }
    setIsSearching(false);
  };

  const getStatusSteps = (status: Complaint['status']) => {
    const steps = [
      { key: 'reported', label: 'Reported', icon: AlertCircle },
      { key: 'verified', label: 'Verified', icon: CheckCircle },
      { key: 'in_progress', label: 'In Progress', icon: Loader2 },
      { key: 'resolved', label: 'Resolved', icon: CheckCircle },
    ];

    const currentIndex = steps.findIndex(s => s.key === status);
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Track Your Complaint
            </h1>
            <p className="text-muted-foreground">
              Enter your Complaint ID to see the latest status.
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-8">
            <div className="glass-card rounded-xl p-6">
              <div className="flex gap-3">
                <Input
                  placeholder="Enter Complaint ID (e.g., CMP-2024-001)"
                  value={complaintId}
                  onChange={(e) => setComplaintId(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" variant="default" disabled={isSearching}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </form>

          {/* Not Found */}
          {notFound && (
            <div className="glass-card rounded-xl p-8 text-center">
              <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="font-display text-xl font-semibold mb-2">Complaint Not Found</h2>
              <p className="text-muted-foreground">
                No complaint found with ID "{complaintId}". Please check the ID and try again.
              </p>
            </div>
          )}

          {/* Complaint Details */}
          {complaint && (
            <div className="space-y-6 animate-fade-in">
              {/* Status Card */}
              <div className="glass-card rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Complaint ID</p>
                    <p className="font-mono font-bold text-lg">{complaint.id}</p>
                  </div>
                  <Badge variant={getStatusColor(complaint.status)} className="text-sm px-3 py-1">
                    {getStatusLabel(complaint.status)}
                  </Badge>
                </div>

                {/* Status Timeline */}
                <div className="mt-6">
                  <div className="flex items-center justify-between relative">
                    {/* Progress Line */}
                    <div className="absolute top-4 left-0 right-0 h-1 bg-border" />
                    <div 
                      className="absolute top-4 left-0 h-1 gradient-primary transition-all duration-500"
                      style={{ 
                        width: `${getStatusSteps(complaint.status).filter(s => s.completed).length / 4 * 100}%` 
                      }}
                    />

                    {getStatusSteps(complaint.status).map((step, index) => (
                      <div key={step.key} className="relative flex flex-col items-center z-10">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            step.completed
                              ? 'gradient-primary text-primary-foreground'
                              : 'bg-secondary text-muted-foreground'
                          } ${step.current ? 'ring-4 ring-primary/20' : ''}`}
                        >
                          <step.icon className={`h-4 w-4 ${step.current && step.key === 'in_progress' ? 'animate-spin' : ''}`} />
                        </div>
                        <span className={`text-xs mt-2 ${step.completed ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Location & Time */}
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-semibold mb-4">Report Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">{complaint.location.landmark}</p>
                      <p className="text-sm text-muted-foreground">{complaint.location.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Reported on {format(complaint.reportedAt, 'MMM d, yyyy')}</p>
                      <p className="text-sm text-muted-foreground">at {format(complaint.reportedAt, 'h:mm a')}</p>
                    </div>
                  </div>
                  {complaint.resolvedAt && (
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-success" />
                      <div>
                        <p className="font-medium">Resolved on {format(complaint.resolvedAt, 'MMM d, yyyy')}</p>
                        <p className="text-sm text-muted-foreground">at {format(complaint.resolvedAt, 'h:mm a')}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Images */}
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-semibold mb-4">Evidence Images</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {complaint.images.reported && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Reported</p>
                      <img
                        src={complaint.images.reported}
                        alt="Reported waste"
                        className="w-full h-40 object-cover rounded-lg"
                      />
                    </div>
                  )}
                  {complaint.images.resolved && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">After Cleanup</p>
                      <img
                        src={complaint.images.resolved}
                        alt="After cleanup"
                        className="w-full h-40 object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              {complaint.description && (
                <div className="glass-card rounded-xl p-6">
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{complaint.description}</p>
                  {complaint.wasteType && (
                    <div className="mt-3">
                      <Badge variant="secondary">{complaint.wasteType}</Badge>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Try Demo IDs */}
          {!complaint && !notFound && (
            <div className="text-center mt-8">
              <p className="text-sm text-muted-foreground mb-3">Try these demo IDs:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {mockComplaints.slice(0, 3).map(c => (
                  <Button
                    key={c.id}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setComplaintId(c.id);
                      setComplaint(c);
                    }}
                  >
                    {c.id}
                  </Button>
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
