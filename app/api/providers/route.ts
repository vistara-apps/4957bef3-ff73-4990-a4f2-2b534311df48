import { NextRequest, NextResponse } from 'next/server';
import { Provider, SearchFilters } from '@/lib/types';

// Mock provider data - in production, this would come from a database
const mockProviders: Provider[] = [
  {
    providerId: 'prov-001',
    name: 'Dr. Sarah Johnson',
    specialty: 'Primary Care',
    address: '123 Health St, Medical City, CA 90210',
    contactInfo: {
      phone: '(555) 123-4567',
      email: 'sarah.johnson@healthcenter.com',
      website: 'https://healthcenter.com/dr-johnson'
    },
    networkAffiliations: ['Blue Cross Blue Shield', 'Aetna', 'Cigna'],
    rating: 4.8,
    distance: 2.3,
    availableSlots: [
      {
        id: 'slot-001',
        dateTime: new Date('2024-09-10T09:00:00'),
        available: true,
        duration: 30
      },
      {
        id: 'slot-002',
        dateTime: new Date('2024-09-10T14:30:00'),
        available: true,
        duration: 30
      }
    ]
  },
  {
    providerId: 'prov-002',
    name: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    address: '456 Heart Ave, Cardiac Center, CA 90211',
    contactInfo: {
      phone: '(555) 234-5678',
      email: 'michael.chen@cardiaccare.com',
      website: 'https://cardiaccare.com/dr-chen'
    },
    networkAffiliations: ['Blue Cross Blue Shield', 'UnitedHealth', 'Kaiser'],
    rating: 4.9,
    distance: 3.7,
    availableSlots: [
      {
        id: 'slot-003',
        dateTime: new Date('2024-09-11T10:00:00'),
        available: true,
        duration: 45
      }
    ]
  },
  {
    providerId: 'prov-003',
    name: 'Dr. Emily Rodriguez',
    specialty: 'Dermatology',
    address: '789 Skin Care Blvd, Derma Clinic, CA 90212',
    contactInfo: {
      phone: '(555) 345-6789',
      email: 'emily.rodriguez@skincare.com',
      website: 'https://skincare.com/dr-rodriguez'
    },
    networkAffiliations: ['Aetna', 'Cigna', 'Humana'],
    rating: 4.7,
    distance: 1.8,
    availableSlots: [
      {
        id: 'slot-004',
        dateTime: new Date('2024-09-12T11:00:00'),
        available: true,
        duration: 30
      },
      {
        id: 'slot-005',
        dateTime: new Date('2024-09-12T15:00:00'),
        available: true,
        duration: 30
      }
    ]
  },
  {
    providerId: 'prov-004',
    name: 'Dr. James Wilson',
    specialty: 'Orthopedics',
    address: '321 Bone St, Orthopedic Center, CA 90213',
    contactInfo: {
      phone: '(555) 456-7890',
      email: 'james.wilson@orthocare.com',
      website: 'https://orthocare.com/dr-wilson'
    },
    networkAffiliations: ['Blue Cross Blue Shield', 'UnitedHealth', 'Aetna'],
    rating: 4.6,
    distance: 4.2,
    availableSlots: [
      {
        id: 'slot-006',
        dateTime: new Date('2024-09-13T08:30:00'),
        available: true,
        duration: 60
      }
    ]
  },
  {
    providerId: 'prov-005',
    name: 'Dr. Lisa Thompson',
    specialty: 'Pediatrics',
    address: '654 Kids Way, Children\'s Medical, CA 90214',
    contactInfo: {
      phone: '(555) 567-8901',
      email: 'lisa.thompson@kidshealth.com',
      website: 'https://kidshealth.com/dr-thompson'
    },
    networkAffiliations: ['Cigna', 'Humana', 'Kaiser'],
    rating: 4.9,
    distance: 2.9,
    availableSlots: [
      {
        id: 'slot-007',
        dateTime: new Date('2024-09-14T13:00:00'),
        available: true,
        duration: 30
      },
      {
        id: 'slot-008',
        dateTime: new Date('2024-09-14T16:30:00'),
        available: true,
        duration: 30
      }
    ]
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const filters: SearchFilters = {
      location: searchParams.get('location') || '',
      specialty: searchParams.get('specialty') || '',
      insuranceNetwork: searchParams.get('insuranceNetwork') || undefined,
      radius: searchParams.get('radius') ? parseInt(searchParams.get('radius')!) : undefined,
      availability: searchParams.get('availability') as 'today' | 'week' | 'month' | undefined
    };

    let filteredProviders = [...mockProviders];

    // Filter by specialty
    if (filters.specialty && filters.specialty !== 'all') {
      filteredProviders = filteredProviders.filter(provider =>
        provider.specialty.toLowerCase().includes(filters.specialty.toLowerCase())
      );
    }

    // Filter by insurance network
    if (filters.insuranceNetwork && filters.insuranceNetwork !== 'all') {
      filteredProviders = filteredProviders.filter(provider =>
        provider.networkAffiliations.some(network =>
          network.toLowerCase().includes(filters.insuranceNetwork!.toLowerCase())
        )
      );
    }

    // Filter by radius
    if (filters.radius) {
      filteredProviders = filteredProviders.filter(provider =>
        provider.distance ? provider.distance <= filters.radius! : true
      );
    }

    // Filter by availability
    if (filters.availability) {
      const now = new Date();
      const cutoffDate = new Date();
      
      switch (filters.availability) {
        case 'today':
          cutoffDate.setHours(23, 59, 59, 999);
          break;
        case 'week':
          cutoffDate.setDate(now.getDate() + 7);
          break;
        case 'month':
          cutoffDate.setMonth(now.getMonth() + 1);
          break;
      }

      filteredProviders = filteredProviders.filter(provider =>
        provider.availableSlots?.some(slot =>
          slot.available && slot.dateTime >= now && slot.dateTime <= cutoffDate
        )
      );
    }

    // Sort by distance (closest first) and then by rating (highest first)
    filteredProviders.sort((a, b) => {
      if (a.distance && b.distance) {
        if (a.distance !== b.distance) {
          return a.distance - b.distance;
        }
      }
      return (b.rating || 0) - (a.rating || 0);
    });

    return NextResponse.json({
      success: true,
      data: filteredProviders,
      message: `Found ${filteredProviders.length} providers`,
      filters: filters
    });

  } catch (error) {
    console.error('Provider search error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to search providers',
        data: []
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { providerId, action } = await request.json();

    if (!providerId || !action) {
      return NextResponse.json(
        { error: 'Provider ID and action are required' },
        { status: 400 }
      );
    }

    const provider = mockProviders.find(p => p.providerId === providerId);
    
    if (!provider) {
      return NextResponse.json(
        { error: 'Provider not found' },
        { status: 404 }
      );
    }

    switch (action) {
      case 'favorite':
        // In a real app, this would save to user's favorites in the database
        return NextResponse.json({
          success: true,
          message: `Added ${provider.name} to favorites`,
          data: { providerId, favorited: true }
        });

      case 'unfavorite':
        return NextResponse.json({
          success: true,
          message: `Removed ${provider.name} from favorites`,
          data: { providerId, favorited: false }
        });

      case 'contact':
        // In a real app, this might log the contact attempt or send a notification
        return NextResponse.json({
          success: true,
          message: `Contact information retrieved for ${provider.name}`,
          data: { 
            providerId,
            contactInfo: provider.contactInfo,
            contacted: true
          }
        });

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Provider action error:', error);
    return NextResponse.json(
      { error: 'Failed to perform provider action' },
      { status: 500 }
    );
  }
}
