'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Provider } from '@/lib/types';
import { 
  MapPin, 
  Phone, 
  Star, 
  Clock, 
  Shield,
  Calendar
} from 'lucide-react';

interface ProviderListItemProps {
  provider: Provider;
  onSelect: () => void;
}

export function ProviderListItem({ provider, onSelect }: ProviderListItemProps) {
  return (
    <Card className="provider-card" onClick={onSelect}>
      <div className="flex items-start space-x-4">
        {/* Provider Avatar */}
        <div className="w-12 h-12 bg-gradient-to-r from-primary to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-semibold text-lg">
            {provider.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>

        {/* Provider Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-textPrimary text-lg">
                {provider.name}
              </h3>
              <p className="text-primary font-medium">
                {provider.specialty}
              </p>
            </div>
            
            {provider.rating && (
              <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium text-yellow-700">
                  {provider.rating}
                </span>
              </div>
            )}
          </div>

          {/* Address */}
          <div className="flex items-center mt-2 text-textSecondary">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="text-sm truncate">{provider.address}</span>
            {provider.distance && (
              <span className="ml-2 text-sm font-medium text-primary">
                {provider.distance} mi
              </span>
            )}
          </div>

          {/* Contact */}
          <div className="flex items-center mt-1 text-textSecondary">
            <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="text-sm">{provider.contactInfo.phone}</span>
          </div>

          {/* Network Affiliations */}
          <div className="flex items-center mt-2">
            <Shield className="w-4 h-4 mr-2 text-green-600 flex-shrink-0" />
            <div className="flex flex-wrap gap-1">
              {provider.networkAffiliations.slice(0, 2).map((network) => (
                <span
                  key={network}
                  className="inline-block px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full"
                >
                  {network}
                </span>
              ))}
              {provider.networkAffiliations.length > 2 && (
                <span className="text-xs text-textSecondary">
                  +{provider.networkAffiliations.length - 2} more
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center text-textSecondary">
              <Clock className="w-4 h-4 mr-1" />
              <span className="text-sm">Next available: Today</span>
            </div>
            
            <Button
              variant="primary"
              size="sm"
              onClick={(e) => {
                e?.stopPropagation();
                // Handle booking
                console.log('Book appointment with:', provider.name);
              }}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
