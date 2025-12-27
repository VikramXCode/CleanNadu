import { Complaint } from '@/types/complaint';

export const mockComplaints: Complaint[] = [
  {
    id: 'CMP-2024-001',
    reportedAt: new Date('2024-12-20T10:30:00'),
    status: 'resolved',
    location: {
      lat: 13.0827,
      lng: 80.2707,
      landmark: 'Near Marina Beach entrance',
      address: 'Marina Beach Road, Chennai',
    },
    images: {
      reported: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400',
      resolved: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    },
    description: 'Construction debris and plastic waste dumped near beach entrance',
    wasteType: 'Construction & Plastic',
    aiConfidence: 0.94,
    resolvedAt: new Date('2024-12-22T14:00:00'),
  },
  {
    id: 'CMP-2024-002',
    reportedAt: new Date('2024-12-24T08:15:00'),
    status: 'verified',
    location: {
      lat: 13.0674,
      lng: 80.2376,
      landmark: 'Behind Saidapet bus stand',
      address: 'Saidapet, Chennai',
    },
    images: {
      reported: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=400',
    },
    description: 'Household waste accumulated in vacant plot',
    wasteType: 'Household',
    aiConfidence: 0.88,
    assignedOfficer: 'Field Officer - Zone 4',
  },
  {
    id: 'CMP-2024-003',
    reportedAt: new Date('2024-12-26T14:45:00'),
    status: 'reported',
    location: {
      lat: 13.0878,
      lng: 80.2785,
      landmark: 'Near IIT Madras back gate',
      address: 'Velachery Road, Chennai',
    },
    images: {
      reported: 'https://images.unsplash.com/photo-1567093358420-5765e3f8a282?w=400',
    },
    description: 'Industrial waste containers spotted',
    wasteType: 'Industrial',
    aiConfidence: 0.76,
    isHotspot: true,
  },
  {
    id: 'CMP-2024-004',
    reportedAt: new Date('2024-12-26T16:20:00'),
    status: 'in_progress',
    location: {
      lat: 13.0524,
      lng: 80.2508,
      landmark: 'Adyar river bank',
      address: 'Adyar, Chennai',
    },
    images: {
      reported: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?w=400',
      verified: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    },
    description: 'Mixed waste along river embankment',
    wasteType: 'Mixed',
    aiConfidence: 0.91,
    assignedOfficer: 'Field Officer - Zone 2',
    isHotspot: true,
  },
  {
    id: 'CMP-2024-005',
    reportedAt: new Date('2024-12-25T11:00:00'),
    status: 'resolved',
    location: {
      lat: 13.0358,
      lng: 80.2099,
      landmark: 'Guindy Industrial Estate',
      address: 'Guindy, Chennai',
    },
    images: {
      reported: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400',
      resolved: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    },
    description: 'Electronic waste dumped in open area',
    wasteType: 'E-Waste',
    aiConfidence: 0.95,
    resolvedAt: new Date('2024-12-26T16:00:00'),
  },
];

export const getStatusColor = (status: Complaint['status']) => {
  switch (status) {
    case 'reported':
      return 'pending';
    case 'verified':
      return 'info';
    case 'in_progress':
      return 'warning';
    case 'resolved':
      return 'success';
    default:
      return 'secondary';
  }
};

export const getStatusLabel = (status: Complaint['status']) => {
  switch (status) {
    case 'reported':
      return 'Reported';
    case 'verified':
      return 'Verified';
    case 'in_progress':
      return 'In Progress';
    case 'resolved':
      return 'Resolved';
    default:
      return status;
  }
};
