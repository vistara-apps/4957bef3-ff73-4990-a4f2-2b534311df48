'use client';

import { AppShell } from '@/components/layout/AppShell';
import { AppointmentBooking } from '@/components/features/AppointmentBooking';

export default function AppointmentsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-display text-textPrimary mb-4">
            Manage Appointments
          </h1>
          <p className="text-body text-textSecondary max-w-2xl mx-auto">
            Book new appointments with healthcare providers and manage your existing appointments.
          </p>
        </div>
        <AppointmentBooking />
      </div>
    </AppShell>
  );
}
