'use client';

import { AppShell } from '@/components/layout/AppShell';
import { ProviderSearch } from '@/components/features/ProviderSearch';

export default function ProvidersPage() {
  return (
    <AppShell>
      <ProviderSearch />
    </AppShell>
  );
}
