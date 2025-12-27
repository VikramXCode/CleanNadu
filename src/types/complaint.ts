export type ComplaintStatus = 'reported' | 'verified' | 'in_progress' | 'resolved';

export interface Complaint {
  id: string;
  reportedAt: Date;
  status: ComplaintStatus;
  location: {
    lat: number;
    lng: number;
    landmark?: string;
    address?: string;
  };
  images: {
    reported?: string;
    verified?: string;
    resolved?: string;
  };
  description?: string;
  wasteType?: string;
  aiConfidence?: number;
  isHotspot?: boolean;
  reporterContact?: string;
  assignedOfficer?: string;
  updatedAt?: Date;
  resolvedAt?: Date;
}

export interface ReportFormData {
  image: File | null;
  location: {
    lat: number;
    lng: number;
    landmark?: string;
  } | null;
  description: string;
  wasteType: string;
  contactInfo?: string;
}
