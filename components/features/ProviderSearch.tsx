'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ProviderListItem } from './ProviderListItem';
import { SearchFilters, Provider } from '@/lib/types';
import { SPECIALTIES, INSURANCE_PROVIDERS, SEARCH_RADIUS_OPTIONS } from '@/lib/constants';
import { Search, MapPin, Filter } from 'lucide-react';

// Mock data for demonstration
const mockProviders: Provider[] = [
  {
    providerId: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Primary Care',
    address: '123 Health St, Medical City, MC 12345',
    contactInfo: {
      phone: '(555) 123-4567',
      email: 'sarah.johnson@healthcenter.com',
    },
    networkAffiliations: ['Blue Cross Blue Shield', 'Aetna', 'UnitedHealthcare'],
    rating: 4.8,
    distance: 2.3,
  },
  {
    providerId: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    address: '456 Heart Ave, Medical City, MC 12345',
    contactInfo: {
      phone: '(555) 234-5678',
      email: 'michael.chen@cardiaccare.com',
    },
    networkAffiliations: ['Cigna', 'Humana', 'Medicare'],
    rating: 4.9,
    distance: 3.7,
  },
  {
    providerId: '3',
    name: 'Dr. Emily Rodriguez',
    specialty: 'Dermatology',
    address: '789 Skin Care Blvd, Medical City, MC 12345',
    contactInfo: {
      phone: '(555) 345-6789',
      email: 'emily.rodriguez@skinhealth.com',
    },
    networkAffiliations: ['Anthem', 'Kaiser Permanente'],
    rating: 4.7,
    distance: 1.8,
  },
];

export function ProviderSearch() {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    specialty: '',
    insuranceNetwork: '',
    radius: 10,
  });
  
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const specialtyOptions = SPECIALTIES.map(specialty => ({
    value: specialty,
    label: specialty,
  }));

  const insuranceOptions = INSURANCE_PROVIDERS.map(provider => ({
    value: provider,
    label: provider,
  }));

  const handleSearch = async () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let filteredProviders = mockProviders;
      
      if (filters.specialty) {
        filteredProviders = filteredProviders.filter(
          provider => provider.specialty === filters.specialty
        );
      }
      
      if (filters.insuranceNetwork) {
        filteredProviders = filteredProviders.filter(
          provider => provider.networkAffiliations.includes(filters.insuranceNetwork!)
        );
      }
      
      setProviders(filteredProviders);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    // Load initial providers
    setProviders(mockProviders);
  }, []);

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-heading text-textPrimary">Find Healthcare Providers</h2>
            <p className="text-body text-textSecondary mt-1">
              Search for in-network doctors and specialists in your area
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Search Form */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <Input
            placeholder="Enter zip code or city"
            value={filters.location}
            onChange={(value) => setFilters({ ...filters, location: value })}
            label="Location"
          />
          
          <Select
            options={specialtyOptions}
            value={filters.specialty}
            onChange={(value) => setFilters({ ...filters, specialty: value })}
            placeholder="Select specialty"
            label="Specialty"
          />
          
          <Select
            options={insuranceOptions}
            value={filters.insuranceNetwork}
            onChange={(value) => setFilters({ ...filters, insuranceNetwork: value })}
            placeholder="Select insurance"
            label="Insurance Network"
          />
          
          <div className="flex items-end">
            <Button
              onClick={handleSearch}
              loading={loading}
              className="w-full"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>

        {/* Advanced Filters (Mobile) */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200 lg:hidden">
            <Select
              options={SEARCH_RADIUS_OPTIONS}
              value={filters.radius?.toString()}
              onChange={(value) => setFilters({ ...filters, radius: parseInt(value) })}
              label="Search Radius"
            />
          </div>
        )}
      </Card>

      {/* Map Placeholder */}
      <Card className="map-container h-64 lg:h-80">
        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
            <p className="text-textSecondary">Interactive map coming soon</p>
            <p className="text-sm text-textSecondary">Providers will be displayed on the map</p>
          </div>
        </div>
      </Card>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-textPrimary">
            {providers.length} Providers Found
          </h3>
          <Select
            options={[
              { value: 'distance', label: 'Distance' },
              { value: 'rating', label: 'Rating' },
              { value: 'name', label: 'Name' },
            ]}
            placeholder="Sort by"
            className="w-32"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {providers.map((provider) => (
            <ProviderListItem
              key={provider.providerId}
              provider={provider}
              onSelect={() => {
                // Handle provider selection
                console.log('Selected provider:', provider);
              }}
            />
          ))}
        </div>

        {loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
