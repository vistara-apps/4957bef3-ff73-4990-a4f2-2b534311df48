'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CostEstimate } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { 
  DollarSign, 
  Shield, 
  CreditCard, 
  CheckCircle, 
  Share2,
  Download
} from 'lucide-react';

interface CostEstimateDisplayProps {
  estimate: CostEstimate;
}

export function CostEstimateDisplay({ estimate }: CostEstimateDisplayProps) {
  const coveragePercentage = Math.round((estimate.insuranceCoverage / estimate.estimatedCost) * 100);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Main Cost Display */}
      <Card className="cost-display">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-textPrimary mb-2">
            Cost Estimate for {estimate.procedureName}
          </h3>
          <p className="text-textSecondary">
            Based on your insurance plan and current market rates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Total Cost */}
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <DollarSign className="w-8 h-8 text-gray-600" />
            </div>
            <h4 className="font-semibold text-textPrimary mb-1">Total Cost</h4>
            <p className="text-2xl font-bold text-textPrimary">
              {formatCurrency(estimate.estimatedCost)}
            </p>
          </div>

          {/* Insurance Coverage */}
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-textPrimary mb-1">Insurance Covers</h4>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(estimate.insuranceCoverage)}
            </p>
            <p className="text-sm text-textSecondary">({coveragePercentage}%)</p>
          </div>

          {/* Your Cost */}
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <CreditCard className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-semibold text-textPrimary mb-1">You Pay</h4>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(estimate.outOfPocketCost)}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-textSecondary mb-2">
            <span>Insurance Coverage</span>
            <span>{coveragePercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${coveragePercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="primary" className="flex-1">
            <Share2 className="w-4 h-4 mr-2" />
            Share Estimate
          </Button>
          <Button variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </Card>

      {/* Explanation */}
      <Card className="p-6">
        <h4 className="font-semibold text-textPrimary mb-3">
          How we calculated this estimate
        </h4>
        <p className="text-textSecondary mb-4">
          {estimate.explanation}
        </p>

        <div className="space-y-2">
          {estimate.factors.map((factor, index) => (
            <div key={index} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-textSecondary">{factor}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Disclaimer */}
      <Card className="p-4 bg-yellow-50 border-yellow-200">
        <div className="flex items-start">
          <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
            <span className="text-white text-xs font-bold">!</span>
          </div>
          <div>
            <h5 className="font-medium text-yellow-800 mb-1">Important Note</h5>
            <p className="text-sm text-yellow-700">
              This is an estimate only. Actual costs may vary based on your specific plan details, 
              provider rates, and additional services that may be required. Always verify coverage 
              with your insurance provider before receiving care.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
