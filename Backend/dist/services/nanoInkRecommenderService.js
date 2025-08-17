"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateInkRecommendation = void 0;
const openai_1 = __importDefault(require("openai"));
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
const generateInkRecommendation = async (input) => {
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
    }
    catch (err) {
        throw new Error("Invalid GPT response format");
    }
};
exports.generateInkRecommendation = generateInkRecommendation;
