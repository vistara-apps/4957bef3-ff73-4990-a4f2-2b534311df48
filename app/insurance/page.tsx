'use client';

import { AppShell } from '@/components/layout/AppShell';
import { InsuranceExplainer } from '@/components/features/InsuranceExplainer';

export default function InsurancePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-display text-textPrimary mb-4">
            Insurance Benefits Explainer
          </h1>
          <p className="text-body text-textSecondary max-w-2xl mx-auto">
            Understand your insurance coverage with AI-powered explanations of complex policy terms and benefits.
          </p>
        </div>
        <InsuranceExplainer />
      </div>
    </AppShell>
  );
}
