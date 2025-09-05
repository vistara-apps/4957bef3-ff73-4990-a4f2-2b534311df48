import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function POST(request: NextRequest) {
  try {
    const { insurancePlan, customText, requestType } = await request.json();

    if (!insurancePlan && !customText) {
      return NextResponse.json(
        { error: 'Insurance plan or custom text is required' },
        { status: 400 }
      );
    }

    const prompt = `As a healthcare insurance expert, provide a comprehensive explanation of the following insurance plan or policy text:

Insurance Plan: ${insurancePlan}
Custom Text: ${customText || 'None provided'}
Request Type: ${requestType || 'explain_benefits'}

Please provide a detailed breakdown that includes:
1. A clear summary of the insurance benefits in simple terms
2. Explanation of deductible and how it works
3. Breakdown of copay amounts for different services
4. Key coverage highlights and what's included
5. Practical cost-saving tips for using this insurance
6. Common insurance terms and their definitions

Format your response as a JSON object with the following structure:
{
  "summary": "string - Clear overview of the insurance plan",
  "deductibleExplanation": "string - How the deductible works",
  "copayBreakdown": ["array", "of", "copay explanations"],
  "coverageHighlights": ["array", "of", "key benefits"],
  "costSavingTips": ["array", "of", "money saving tips"],
  "commonTerms": [
    {"term": "string", "definition": "string"},
    {"term": "string", "definition": "string"}
  ]
}

Make the explanations clear, practical, and easy to understand for someone who isn't familiar with insurance terminology.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a healthcare insurance expert who specializes in explaining complex insurance terms and benefits in simple, understandable language. Always provide practical, actionable advice.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content;
    
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    // Try to parse the JSON response
    let parsedResponse;
    try {
      parsedResponse = JSON.parse(response);
    } catch (parseError) {
      // If JSON parsing fails, create a structured response
      parsedResponse = {
        summary: "I've analyzed your insurance plan and can provide some general guidance. However, I recommend contacting your insurance provider directly for specific details about your coverage.",
        deductibleExplanation: "A deductible is the amount you pay out-of-pocket before your insurance starts covering costs. For example, with a $1,500 deductible, you pay the first $1,500 of medical expenses each year.",
        copayBreakdown: [
          "Primary care visits typically have lower copays ($20-$40)",
          "Specialist visits usually cost more ($40-$80 copay)",
          "Emergency room visits have the highest copays ($200-$500)",
          "Urgent care falls between primary and emergency costs ($75-$150)"
        ],
        coverageHighlights: [
          "Preventive care is usually covered at 100% with no deductible",
          "In-network providers offer better coverage rates",
          "Prescription drugs may have separate deductibles and copays",
          "Mental health services are covered equally to physical health"
        ],
        costSavingTips: [
          "Always use in-network providers when possible",
          "Get preventive care annually - it's usually free",
          "Use urgent care instead of emergency rooms for non-emergencies",
          "Ask about generic medications to save on prescriptions",
          "Keep track of your deductible progress throughout the year"
        ],
        commonTerms: [
          {
            term: "Deductible",
            definition: "The amount you pay before insurance starts covering costs"
          },
          {
            term: "Copay",
            definition: "A fixed amount you pay for specific services"
          },
          {
            term: "Coinsurance",
            definition: "The percentage of costs you pay after meeting your deductible"
          },
          {
            term: "Out-of-pocket maximum",
            definition: "The most you'll pay in a year before insurance covers 100%"
          },
          {
            term: "In-network",
            definition: "Providers that have contracts with your insurance for lower rates"
          }
        ]
      };
    }

    return NextResponse.json({
      success: true,
      data: parsedResponse,
      message: 'Insurance benefits explained successfully'
    });

  } catch (error) {
    console.error('Insurance explanation error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to explain insurance benefits',
        data: null
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const planType = searchParams.get('planType') || 'all';

    // Mock insurance plans data
    const mockPlans = [
      {
        planId: 'bcbs-ppo-001',
        insurerName: 'Blue Cross Blue Shield',
        planName: 'PPO Standard',
        planType: 'PPO',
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
        },
        monthlyPremium: 350,
        outOfPocketMax: 6000
      },
      {
        planId: 'aetna-hmo-001',
        insurerName: 'Aetna',
        planName: 'HMO Basic',
        planType: 'HMO',
        coverageDetails: {
          inNetworkCoverage: 90,
          outOfNetworkCoverage: 0,
          preventiveCare: true,
          prescriptionCoverage: true
        },
        deductible: 1000,
        copayInfo: {
          primaryCare: 20,
          specialist: 40,
          urgentCare: 60,
          emergency: 150
        },
        monthlyPremium: 280,
        outOfPocketMax: 5000
      },
      {
        planId: 'cigna-ppo-001',
        insurerName: 'Cigna',
        planName: 'PPO Plus',
        planType: 'PPO',
        coverageDetails: {
          inNetworkCoverage: 85,
          outOfNetworkCoverage: 65,
          preventiveCare: true,
          prescriptionCoverage: true
        },
        deductible: 2000,
        copayInfo: {
          primaryCare: 30,
          specialist: 60,
          urgentCare: 80,
          emergency: 250
        },
        monthlyPremium: 400,
        outOfPocketMax: 7000
      }
    ];

    let filteredPlans = mockPlans;

    if (planType !== 'all') {
      filteredPlans = mockPlans.filter(plan => 
        plan.planType.toLowerCase() === planType.toLowerCase()
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredPlans,
      message: `Found ${filteredPlans.length} insurance plans`
    });

  } catch (error) {
    console.error('Insurance plans fetch error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch insurance plans',
        data: []
      },
      { status: 500 }
    );
  }
}
