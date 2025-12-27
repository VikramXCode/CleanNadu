import { useState, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Camera, MapPin, Upload, X, Loader2, CheckCircle, Navigation } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const wasteTypes = [
  'Household Waste',
  'Construction Debris',
  'Industrial Waste',
  'E-Waste',
  'Plastic Waste',
  'Mixed Waste',
  'Other',
];

export default function ReportPage() {
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [landmark, setLandmark] = useState('');
  const [description, setDescription] = useState('');
  const [wasteType, setWasteType] = useState('');
  const [contact, setContact] = useState('');
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetLocation = () => {
    setIsGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setIsGettingLocation(false);
          toast({
            title: 'Location captured',
            description: 'GPS coordinates have been recorded.',
          });
        },
        (error) => {
          setIsGettingLocation(false);
          toast({
            title: 'Location error',
            description: 'Could not get your location. Please enter landmark manually.',
            variant: 'destructive',
          });
        }
      );
    } else {
      setIsGettingLocation(false);
      toast({
        title: 'Not supported',
        description: 'Geolocation is not supported by your browser.',
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!image) {
      toast({
        title: 'Image required',
        description: 'Please upload a photo of the waste dumping site.',
        variant: 'destructive',
      });
      return;
    }

    if (!location && !landmark) {
      toast({
        title: 'Location required',
        description: 'Please share GPS location or enter a landmark.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newComplaintId = `CMP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    setComplaintId(newComplaintId);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="max-w-md mx-auto text-center px-4">
            <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle className="h-10 w-10 text-primary-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">
              Report Submitted!
            </h1>
            <p className="text-muted-foreground mb-6">
              Your complaint has been registered successfully. Use the ID below to track progress.
            </p>
            <div className="glass-card rounded-xl p-6 mb-6">
              <p className="text-sm text-muted-foreground mb-2">Your Complaint ID</p>
              <p className="font-mono text-2xl font-bold text-primary">{complaintId}</p>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              {contact && `We'll send updates to ${contact}`}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="default" onClick={() => window.location.href = `/track?id=${complaintId}`}>
                Track Complaint
              </Button>
              <Button variant="outline" onClick={() => {
                setSubmitted(false);
                setImage(null);
                setImageFile(null);
                setLocation(null);
                setLandmark('');
                setDescription('');
                setWasteType('');
                setContact('');
              }}>
                Report Another
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Report Illegal Waste Dumping
            </h1>
            <p className="text-muted-foreground">
              No login required. Your report helps keep our city clean.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div className="glass-card rounded-xl p-6">
              <Label className="text-base font-semibold mb-4 block">
                Upload Photo <span className="text-destructive">*</span>
              </Label>
              
              {!image ? (
                <div
                  className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-medium mb-1">Click to upload or take a photo</p>
                  <p className="text-sm text-muted-foreground">JPG, PNG up to 10MB</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={image}
                    alt="Uploaded waste"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-3 right-3"
                    onClick={() => {
                      setImage(null);
                      setImageFile(null);
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {/* Location */}
            <div className="glass-card rounded-xl p-6">
              <Label className="text-base font-semibold mb-4 block">
                Location <span className="text-destructive">*</span>
              </Label>
              
              <div className="space-y-4">
                <Button
                  type="button"
                  variant={location ? 'success' : 'outline'}
                  className="w-full gap-2"
                  onClick={handleGetLocation}
                  disabled={isGettingLocation}
                >
                  {isGettingLocation ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : location ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <Navigation className="h-4 w-4" />
                  )}
                  {location ? 'GPS Location Captured' : 'Use My Current Location'}
                </Button>
                
                {location && (
                  <p className="text-sm text-muted-foreground text-center">
                    Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                  </p>
                )}

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or describe location</span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="landmark" className="text-sm">Landmark / Address</Label>
                  <Input
                    id="landmark"
                    placeholder="e.g., Near Marina Beach entrance, opposite bus stop"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="glass-card rounded-xl p-6">
              <Label className="text-base font-semibold mb-4 block">Details</Label>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="wasteType" className="text-sm">Type of Waste</Label>
                  <Select value={wasteType} onValueChange={setWasteType}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select waste type" />
                    </SelectTrigger>
                    <SelectContent>
                      {wasteTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description" className="text-sm">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what you see..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1.5 min-h-[100px]"
                  />
                </div>
              </div>
            </div>

            {/* Contact (Optional) */}
            <div className="glass-card rounded-xl p-6">
              <Label className="text-base font-semibold mb-1 block">Get Updates (Optional)</Label>
              <p className="text-sm text-muted-foreground mb-4">
                Receive status updates on your report.
              </p>
              <Input
                placeholder="Phone number or email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="hero"
              size="xl"
              className="w-full gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Submitting Report...
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  Submit Report
                </>
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By submitting, you confirm this is a genuine report. False reports may be flagged.
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
