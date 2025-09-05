'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle,
  AlertCircle,
  User,
  Stethoscope,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Appointment, Provider, TimeSlot } from '@/lib/types';

interface BookingStep {
  id: string;
  title: string;
  completed: boolean;
}

export function AppointmentBooking() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const steps: BookingStep[] = [
    { id: 'provider', title: 'Select Provider', completed: !!selectedProvider },
    { id: 'slot', title: 'Choose Time', completed: !!selectedSlot },
    { id: 'confirm', title: 'Confirm Booking', completed: false }
  ];

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/appointments');
      const data = await response.json();
      
      if (data.success) {
        setAppointments(data.data);
      } else {
        setError(data.error || 'Failed to fetch appointments');
      }
    } catch (err) {
      setError('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleProviderSelect = (provider: Provider) => {
    setSelectedProvider(provider);
    setCurrentStep(1);
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setCurrentStep(2);
  };

  const handleBookAppointment = async () => {
    if (!selectedProvider || !selectedSlot) return;

    try {
      setLoading(true);
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          providerId: selectedProvider.providerId,
          slotId: selectedSlot.id,
          dateTime: selectedSlot.dateTime,
          notes: 'Booked via HealthNav'
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Reset form and refresh appointments
        setSelectedProvider(null);
        setSelectedSlot(null);
        setCurrentStep(0);
        await fetchAppointments();
        setError(null);
      } else {
        setError(data.error || 'Failed to book appointment');
      }
    } catch (err) {
      setError('Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date));
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(date));
  };

  return (
    <div className="space-y-8">
      {/* Existing Appointments */}
      <div>
        <h2 className="text-heading text-textPrimary mb-6">Your Appointments</h2>
        
        {loading && appointments.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-textSecondary">Loading appointments...</p>
          </Card>
        ) : appointments.length === 0 ? (
          <Card className="p-8 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-textPrimary mb-2">No appointments scheduled</h3>
            <p className="text-textSecondary mb-4">Book your first appointment to get started</p>
            <Button onClick={() => setCurrentStep(0)}>
              <Plus className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </Card>
        ) : (
          <div className="grid gap-4">
            {appointments.map((appointment) => (
              <Card key={appointment.appointmentId} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-textPrimary">
                        Appointment #{appointment.appointmentId.slice(-6)}
                      </h3>
                      <p className="text-sm text-textSecondary mb-2">
                        Provider ID: {appointment.providerId}
                      </p>
                      <div className="flex items-center text-sm text-textSecondary space-x-4">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(appointment.dateTime)}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {formatTime(appointment.dateTime)}
                        </span>
                      </div>
                      {appointment.estimatedCost && (
                        <p className="text-sm text-green-600 mt-1">
                          Estimated cost: ${appointment.estimatedCost}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                      appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Book New Appointment */}
      <div>
        <h2 className="text-heading text-textPrimary mb-6">Book New Appointment</h2>
        
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                index <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step.completed ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span className={`ml-3 text-sm font-medium ${
                index <= currentStep ? 'text-textPrimary' : 'text-textSecondary'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <ChevronRight className="w-5 h-5 text-gray-300 mx-4" />
              )}
            </div>
          ))}
        </div>

        {error && (
          <Card className="p-4 mb-6 bg-red-50 border-red-200">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
              <p className="text-red-800">{error}</p>
            </div>
          </Card>
        )}

        {/* Step Content */}
        {currentStep === 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Select a Provider</h3>
            <p className="text-textSecondary mb-6">
              Choose from your recent providers or search for new ones.
            </p>
            
            <div className="space-y-4">
              <Button 
                variant="outline" 
                className="w-full justify-between"
                onClick={() => window.location.href = '/providers'}
              >
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Search for Providers
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
              
              {/* Mock recent providers */}
              <div className="border-t pt-4">
                <h4 className="font-medium text-textPrimary mb-3">Recent Providers</h4>
                <div className="space-y-2">
                  {[
                    { id: 'prov-001', name: 'Dr. Sarah Johnson', specialty: 'Primary Care' },
                    { id: 'prov-002', name: 'Dr. Michael Chen', specialty: 'Cardiology' }
                  ].map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => handleProviderSelect({
                        providerId: provider.id,
                        name: provider.name,
                        specialty: provider.specialty,
                        address: '123 Health St, Medical City, CA 90210',
                        contactInfo: { phone: '(555) 123-4567' },
                        networkAffiliations: ['Blue Cross Blue Shield'],
                        availableSlots: [
                          {
                            id: 'slot-001',
                            dateTime: new Date('2024-09-10T09:00:00'),
                            available: true,
                            duration: 30
                          }
                        ]
                      })}
                      className="w-full p-3 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-textPrimary">{provider.name}</div>
                      <div className="text-sm text-textSecondary">{provider.specialty}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}

        {currentStep === 1 && selectedProvider && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Choose Appointment Time</h3>
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <User className="w-5 h-5 text-blue-600 mr-2" />
                <div>
                  <div className="font-medium text-textPrimary">{selectedProvider.name}</div>
                  <div className="text-sm text-textSecondary">{selectedProvider.specialty}</div>
                </div>
              </div>
            </div>
            
            <div className="grid gap-3">
              {selectedProvider.availableSlots?.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => handleSlotSelect(slot)}
                  className="p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-textPrimary">
                        {formatDate(slot.dateTime)}
                      </div>
                      <div className="text-sm text-textSecondary">
                        {formatTime(slot.dateTime)} ({slot.duration} minutes)
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </Card>
        )}

        {currentStep === 2 && selectedProvider && selectedSlot && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Confirm Appointment</h3>
            
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-textPrimary mb-2">Provider</h4>
                <div className="flex items-center">
                  <User className="w-4 h-4 text-gray-600 mr-2" />
                  <span>{selectedProvider.name} - {selectedProvider.specialty}</span>
                </div>
                <div className="flex items-center mt-1">
                  <MapPin className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-sm text-textSecondary">{selectedProvider.address}</span>
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-textPrimary mb-2">Appointment Details</h4>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-gray-600 mr-2" />
                  <span>{formatDate(selectedSlot.dateTime)}</span>
                </div>
                <div className="flex items-center mt-1">
                  <Clock className="w-4 h-4 text-gray-600 mr-2" />
                  <span>{formatTime(selectedSlot.dateTime)} ({selectedSlot.duration} minutes)</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(1)}
                disabled={loading}
              >
                Back
              </Button>
              <Button 
                onClick={handleBookAppointment}
                disabled={loading}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                    Booking...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Confirm Booking
                  </>
                )}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
