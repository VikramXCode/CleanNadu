import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="gradient-primary p-2 rounded-lg">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-display font-bold text-lg">CleanCity</span>
                <p className="text-xs text-muted-foreground">GeoTech Platform</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              A civic initiative to keep our city clean through community participation and smart technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/report" className="hover:text-primary transition-colors">Report Waste</a></li>
              <li><a href="/track" className="hover:text-primary transition-colors">Track Complaint</a></li>
              <li><a href="/map" className="hover:text-primary transition-colors">View Map</a></li>
              <li><a href="/admin" className="hover:text-primary transition-colors">Admin Portal</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>1800-123-4567 (Toll Free)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>cleancity@civic.gov.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} CleanCity GeoTech Platform. A Government Initiative.</p>
        </div>
      </div>
    </footer>
  );
}
