import OpenAI from 'openai';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();
const prisma = new PrismaClient();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateInkRecommendation = async (input: any) => {
  const prompt = `
You are a scientific AI assistant helping with NanoInk formulation.

Given:
Material: ${input.material}
Target Size: ${input.targetSize} nm ± ${input.toleranceSize}
Concentration: ${input.concentration} ± ${input.toleranceConc}
Viscosity: ${input.viscosity} ± ${input.toleranceViscosity}
Surface Area: ${input.surfaceArea} ± ${input.toleranceSurface}
Conductivity: ${input.conductivity}
Shape: ${input.shape}

Recommend the following print parameters in JSON format:
- laserFluence (J/cm²)
- repetitionRate (Hz)
- pulseWidth (ps)
- scanSpeed (mm/s)
- hatchSpacing (µm)
- estimatedAblationTime (s)
`;


  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
  });

  try {
    const content = response.choices[0].message.content;
    const output = JSON.parse(content || '{}');

    
    await prisma.recommendationLog.create({
  data: {
    outputData: output,
  },
});

    return output;
  } catch (err) {
    throw new Error("Invalid GPT response format");
  }
};
