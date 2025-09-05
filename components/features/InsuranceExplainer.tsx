'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { 
  FileText, 
  Brain, 
  DollarSign, 
  Shield, 
  AlertCircle,
  CheckCircle,
  Upload,
  Lightbulb,
  TrendingUp,
  Info
} from 'lucide-react';
import { InsurancePlan } from '@/lib/types';

interface InsuranceExplanation {
  summary: string;
  deductibleExplanation: string;
  copayBreakdown: string[];
  coverageHighlights: string[];
  costSavingTips: string[];
  commonTerms: { term: string; definition: string }[];
}

export function InsuranceExplainer() {
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');
  const [explanation, setExplanation] = useState<InsuranceExplanation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const commonPlans = [
    { value: 'bcbs-ppo', label: 'Blue Cross Blue Shield PPO' },
    { value: 'aetna-hmo', label: 'Aetna HMO' },
    { value: 'cigna-ppo', label: 'Cigna PPO' },
    { value: 'unitedhealth-hmo', label: 'UnitedHealth HMO' },
    { value: 'kaiser-hmo', label: 'Kaiser Permanente HMO' },
    { value: 'humana-ppo', label: 'Humana PPO' },
    { value: 'custom', label: 'Enter custom insurance text' }
  ];

  const handleExplainInsurance = async () => {
    if (!selectedPlan && !customText.trim()) {
      setError('Please select an insurance plan or enter custom text');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const requestBody = {
        insurancePlan: selectedPlan !== 'custom' ? selectedPlan : 'Custom Plan',
        customText: selectedPlan === 'custom' ? customText : '',
        requestType: 'explain_benefits'
      };

      const response = await fetch('/api/insurance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      
      if (data.success) {
        setExplanation(data.data);
      } else {
        setError(data.error || 'Failed to explain insurance benefits');
      }
    } catch (err) {
      setError('Failed to explain insurance benefits');
    } finally {
      setLoading(false);
    }
  };

  const mockInsurancePlans: InsurancePlan[] = [
    {
      planId: 'bcbs-ppo-001',
      insurerName: 'Blue Cross Blue Shield',
      planName: 'PPO Standard',
      coverageDetails: {
        inNetworkCoverage: 80,
        outOfNetworkCoverage: 60,
        preventiveCare: true,
        prescriptionCoverage: true
      },
      deductible: 1500,
      copayInfo: {
        primaryCare: 25,
        specialist: 50,
        urgentCare: 75,
        emergency: 200
      }
    }
  ];

  return (
    <div className="space-y-8">
      {/* Insurance Plan Selection */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Shield className="w-6 h-6 text-blue-600 mr-2" />
          <h2 className="text-heading text-textPrimary">Select Your Insurance Plan</h2>
        </div>
        
        <div className="space-y-4">
          <Select
            label="Insurance Plan"
            options={commonPlans}
            value={selectedPlan}
            onChange={setSelectedPlan}
            placeholder="Choose your insurance plan..."
          />

          {selectedPlan === 'custom' && (
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Enter Insurance Policy Text
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Paste your insurance policy text, benefits summary, or specific coverage details here..."
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
              <p className="text-xs text-textSecondary mt-1">
                You can paste text from your insurance card, benefits summary, or policy documents
              </p>
            </div>
          )}

          <Button 
            onClick={handleExplainInsurance}
            disabled={loading || (!selectedPlan && !customText.trim())}
            className="w-full"
          >
            {loading ? (
              <>
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                Analyzing Insurance...
              </>
            ) : (
              <>
                <Brain className="w-4 h-4 mr-2" />
                Explain My Benefits
              </>
            )}
          </Button>
        </div>
      </Card>

      {error && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
            <p className="text-red-800">{error}</p>
          </div>
        </Card>
      )}

      {/* Insurance Explanation Results */}
      {explanation && (
        <div className="space-y-6">
          {/* Summary */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <FileText className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="text-lg font-semibold text-textPrimary">Benefits Summary</h3>
            </div>
            <p className="text-textSecondary leading-relaxed">{explanation.summary}</p>
          </Card>

          {/* Deductible Explanation */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <DollarSign className="w-6 h-6 text-orange-600 mr-2" />
              <h3 className="text-lg font-semibold text-textPrimary">Deductible Explained</h3>
            </div>
            <p className="text-textSecondary leading-relaxed">{explanation.deductibleExplanation}</p>
          </Card>

          {/* Copay Breakdown */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-textPrimary">Copay Breakdown</h3>
            </div>
            <div className="space-y-2">
              {explanation.copayBreakdown.map((copay, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-textSecondary">{copay}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Coverage Highlights */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <Shield className="w-6 h-6 text-purple-600 mr-2" />
              <h3 className="text-lg font-semibold text-textPrimary">Coverage Highlights</h3>
            </div>
            <div className="grid gap-3">
              {explanation.coverageHighlights.map((highlight, index) => (
                <div key={index} className="flex items-start p-3 bg-purple-50 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-textPrimary">{highlight}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Cost Saving Tips */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <Lightbulb className="w-6 h-6 text-yellow-600 mr-2" />
              <h3 className="text-lg font-semibold text-textPrimary">Cost Saving Tips</h3>
            </div>
            <div className="space-y-3">
              {explanation.costSavingTips.map((tip, index) => (
                <div key={index} className="flex items-start p-3 bg-yellow-50 rounded-lg">
                  <Lightbulb className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-textPrimary">{tip}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Common Terms */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <Info className="w-6 h-6 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold text-textPrimary">Common Insurance Terms</h3>
            </div>
            <div className="space-y-4">
              {explanation.commonTerms.map((term, index) => (
                <div key={index} className="border-l-4 border-gray-200 pl-4">
                  <h4 className="font-medium text-textPrimary">{term.term}</h4>
                  <p className="text-sm text-textSecondary mt-1">{term.definition}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Sample Insurance Plans */}
      {!explanation && (
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <Info className="w-6 h-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-textPrimary">Sample Insurance Plan</h3>
          </div>
          <p className="text-textSecondary mb-4">
            Here's an example of how we break down insurance benefits:
          </p>
          
          {mockInsurancePlans.map((plan) => (
            <div key={plan.planId} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-textPrimary">{plan.insurerName} - {plan.planName}</h4>
                <span className="text-sm text-textSecondary">Plan ID: {plan.planId}</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium text-textPrimary mb-2">Coverage</h5>
                  <ul className="text-sm text-textSecondary space-y-1">
                    <li>• In-Network: {plan.coverageDetails.inNetworkCoverage}%</li>
                    <li>• Out-of-Network: {plan.coverageDetails.outOfNetworkCoverage}%</li>
                    <li>• Preventive Care: {plan.coverageDetails.preventiveCare ? 'Covered' : 'Not Covered'}</li>
                    <li>• Prescriptions: {plan.coverageDetails.prescriptionCoverage ? 'Covered' : 'Not Covered'}</li>
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-medium text-textPrimary mb-2">Costs</h5>
                  <ul className="text-sm text-textSecondary space-y-1">
                    <li>• Deductible: ${plan.deductible}</li>
                    <li>• Primary Care: ${plan.copayInfo.primaryCare}</li>
                    <li>• Specialist: ${plan.copayInfo.specialist}</li>
                    <li>• Emergency: ${plan.copayInfo.emergency}</li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
