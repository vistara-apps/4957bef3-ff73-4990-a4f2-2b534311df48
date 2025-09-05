'use client';

import { AppShell } from '@/components/layout/AppShell';
import { CostEstimator } from '@/components/features/CostEstimator';

export default function CostEstimatePage() {
  return (
    <AppShell>
      <CostEstimator />
    </AppShell>
  );
}
