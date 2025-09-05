'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CostEstimateDisplay } from './CostEstimateDisplay';
import { CostEstimate } from '@/lib/types';
import { COMMON_PROCEDURES, INSURANCE_PROVIDERS } from '@/lib/constants';
import { Calculator, DollarSign, Info } from 'lucide-react';

export function CostEstimator() {
  const [procedure, setProcedure] = useState('');
  const [insurancePlan, setInsurancePlan] = useState('');
  const [customProcedure, setCustomProcedure] = useState('');
  const [estimate, setEstimate] = useState<CostEstimate | null>(null);
  const [loading, setLoading] = useState(false);

  const procedureOptions = COMMON_PROCEDURES.map(proc => ({
    value: proc,
    label: proc,
  }));

  const insuranceOptions = INSURANCE_PROVIDERS.map(provider => ({
    value: provider,
    label: provider,
  }));

  const handleEstimate = async () => {
    if (!procedure && !customProcedure) return;
    if (!insurancePlan) return;

    setLoading(true);

    // Simulate API call to get cost estimate
    setTimeout(() => {
      const procedureName = procedure || customProcedure;
      const mockEstimate: CostEstimate = {
        procedureName,
        estimatedCost: 850,
        insuranceCoverage: 680,
        outOfPocketCost: 170,
        explanation: `Based on your ${insurancePlan} insurance plan, this procedure is typically covered at 80% after your deductible is met. The estimated cost includes facility fees, provider fees, and any associated lab work.`,
        factors: [
          'In-network provider discount applied',
          'Deductible: $500 (assumed met)',
          'Coinsurance: 20% patient responsibility',
          'No prior authorization required',
        ],
      };
      
      setEstimate(mockEstimate);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-accent to-orange-500 rounded-lg flex items-center justify-center mr-4">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-heading text-textPrimary">Cost Estimator</h2>
            <p className="text-body text-textSecondary">
              Get personalized cost estimates for medical procedures
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <Info className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-blue-900">How it works</h4>
              <p className="text-sm text-blue-700 mt-1">
                Our AI analyzes your insurance plan details and provides estimated costs based on current market rates and your specific coverage.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Estimation Form */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-6">
          Get Your Cost Estimate
        </h3>

        <div className="space-y-6">
          {/* Insurance Plan */}
          <Select
            options={insuranceOptions}
            value={insurancePlan}
            onChange={setInsurancePlan}
            placeholder="Select your insurance plan"
            label="Insurance Plan"
            required
          />

          {/* Procedure Selection */}
          <div>
            <Select
              options={procedureOptions}
              value={procedure}
              onChange={(value) => {
                setProcedure(value);
                if (value) setCustomProcedure('');
              }}
              placeholder="Select a common procedure"
              label="Medical Procedure"
            />
            
            <div className="mt-3">
              <Input
                placeholder="Or describe your procedure..."
                value={customProcedure}
                onChange={(value) => {
                  setCustomProcedure(value);
                  if (value) setProcedure('');
                }}
                label="Custom Procedure"
              />
            </div>
          </div>

          {/* Additional Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="e.g., 12345"
              label="Zip Code (Optional)"
            />
            <Select
              options={[
                { value: 'inpatient', label: 'Inpatient' },
                { value: 'outpatient', label: 'Outpatient' },
                { value: 'emergency', label: 'Emergency' },
              ]}
              placeholder="Select setting"
              label="Care Setting (Optional)"
            />
          </div>

          <Button
            onClick={handleEstimate}
            loading={loading}
            disabled={(!procedure && !customProcedure) || !insurancePlan}
            className="w-full md:w-auto"
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Get Cost Estimate
          </Button>
        </div>
      </Card>

      {/* Cost Estimate Results */}
      {estimate && (
        <CostEstimateDisplay estimate={estimate} />
      )}

      {/* Educational Content */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">
          Understanding Your Healthcare Costs
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-textPrimary mb-2">Deductible</h4>
            <p className="text-sm text-textSecondary">
              The amount you pay before your insurance starts covering costs.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-textPrimary mb-2">Coinsurance</h4>
            <p className="text-sm text-textSecondary">
              The percentage you pay after meeting your deductible.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-textPrimary mb-2">Copay</h4>
            <p className="text-sm text-textSecondary">
              A fixed amount you pay for specific services.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
