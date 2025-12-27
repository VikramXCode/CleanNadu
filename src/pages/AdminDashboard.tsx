import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  MapPin, List, Search, Filter, LogOut, Bell, Settings, 
  AlertTriangle, Clock, CheckCircle, Eye, Camera, ChevronRight,
  BarChart3, Users, FileText, TrendingUp
} from 'lucide-react';
import { mockComplaints, getStatusColor, getStatusLabel } from '@/data/mockComplaints';
import { formatDistanceToNow, format } from 'date-fns';
import { Link, useNavigate } from 'react-router-dom';
import { Complaint } from '@/types/complaint';

export default function AdminDashboard() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const navigate = useNavigate();

  const filteredComplaints = mockComplaints.filter(c => {
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesSearch = !searchQuery || 
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.landmark?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: mockComplaints.length,
    pending: mockComplaints.filter(c => c.status === 'reported').length,
    inProgress: mockComplaints.filter(c => c.status === 'verified' || c.status === 'in_progress').length,
    resolved: mockComplaints.filter(c => c.status === 'resolved').length,
    hotspots: mockComplaints.filter(c => c.isHotspot).length,
  };

  const handleLogout = () => {
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border hidden lg:flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="gradient-primary p-2 rounded-lg">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-display font-bold text-lg">CleanCity</span>
              <p className="text-xs text-muted-foreground">Admin Portal</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <Button variant="secondary" className="w-full justify-start gap-2">
            <FileText className="h-4 w-4" />
            Complaints
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <MapPin className="h-4 w-4" />
            Map View
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <AlertTriangle className="h-4 w-4" />
            Hotspots
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Users className="h-4 w-4" />
            Officers
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="font-semibold text-primary">AO</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">Admin Officer</p>
              <p className="text-xs text-muted-foreground truncate">Zone 4</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border px-4 lg:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="lg:hidden flex items-center gap-2">
              <Link to="/" className="flex items-center gap-2">
                <div className="gradient-primary p-2 rounded-lg">
                  <MapPin className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-display font-bold">CleanCity</span>
              </Link>
            </div>
            <div className="hidden lg:block">
              <h1 className="font-display text-xl font-bold">Complaint Management</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              </Button>
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 lg:p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[
              { label: 'Total Reports', value: stats.total, icon: FileText, color: 'primary' },
              { label: 'Pending', value: stats.pending, icon: Clock, color: 'accent' },
              { label: 'In Progress', value: stats.inProgress, icon: TrendingUp, color: 'info' },
              { label: 'Resolved', value: stats.resolved, icon: CheckCircle, color: 'success' },
              { label: 'Hotspots', value: stats.hotspots, icon: AlertTriangle, color: 'destructive' },
            ].map((stat, i) => (
              <div key={i} className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                    <stat.icon className={`h-5 w-5 text-${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="glass-card rounded-xl p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="reported">Reported</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Complaints Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredComplaints.map(complaint => (
              <div
                key={complaint.id}
                className={`glass-card rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer ${
                  selectedComplaint?.id === complaint.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedComplaint(
                  selectedComplaint?.id === complaint.id ? null : complaint
                )}
              >
                <div className="relative aspect-video">
                  <img
                    src={complaint.images.reported}
                    alt={complaint.id}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant={getStatusColor(complaint.status)}>
                      {getStatusLabel(complaint.status)}
                    </Badge>
                    {complaint.isHotspot && (
                      <Badge variant="destructive">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Hotspot
                      </Badge>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-mono text-sm">{complaint.id}</p>
                    <div className="flex items-center gap-1 text-white/80 text-xs mt-1">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">{complaint.location.landmark}</span>
                    </div>
                  </div>
                </div>
                
                {selectedComplaint?.id === complaint.id && (
                  <div className="p-4 border-t border-border animate-fade-in">
                    <p className="text-sm text-muted-foreground mb-3">{complaint.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                      <Clock className="h-3 w-3" />
                      {format(complaint.reportedAt, 'MMM d, yyyy h:mm a')}
                    </div>
                    {complaint.aiConfidence && (
                      <div className="mb-4">
                        <p className="text-xs text-muted-foreground mb-1">AI Confidence</p>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div 
                            className="h-full gradient-primary rounded-full"
                            style={{ width: `${complaint.aiConfidence * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-right mt-1">{(complaint.aiConfidence * 100).toFixed(0)}%</p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-1">
                        <Eye className="h-3 w-3" />
                        View
                      </Button>
                      {complaint.status !== 'resolved' && (
                        <Button variant="default" size="sm" className="flex-1 gap-1">
                          <Camera className="h-3 w-3" />
                          Verify
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredComplaints.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-1">No complaints found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
