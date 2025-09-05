import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
  try {
    const { procedure, insurancePlan, additionalContext } = await request.json();

    if (!procedure || !insurancePlan) {
      return NextResponse.json(
        { error: 'Procedure and insurance plan are required' },
        { status: 400 }
      );
    }

    const prompt = `As a healthcare cost estimation expert, provide a detailed cost breakdown for the following:

Procedure: ${procedure}
Insurance Plan: ${insurancePlan}
Additional Context: ${additionalContext || 'None provided'}

Please provide:
1. Estimated total cost range
2. Typical insurance coverage percentage
3. Estimated out-of-pocket cost
4. Factors that could affect the cost
5. Tips for reducing costs

Format your response as a JSON object with the following structure:
{
  "estimatedCost": number,
  "insuranceCoverage": number,
  "outOfPocketCost": number,
  "explanation": "string",
  "factors": ["array", "of", "strings"],
  "costSavingTips": ["array", "of", "tips"]
}`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a healthcare cost estimation expert. Provide accurate, helpful cost estimates based on current healthcare market data.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000,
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
        estimatedCost: 850,
        insuranceCoverage: 680,
        outOfPocketCost: 170,
        explanation: response,
        factors: ['Response could not be parsed as JSON'],
        costSavingTips: ['Verify with your insurance provider for exact costs']
      };
    }

    return NextResponse.json(parsedResponse);

  } catch (error) {
    console.error('OpenAI API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate cost estimate' },
      { status: 500 }
    );
  }
}
