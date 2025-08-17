"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runClosedLoopWithGPT = exports.runClosedLoopWithMock = void 0;
const openai_1 = __importDefault(require("openai"));
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
// Entry point for mock-based closed loop
const runClosedLoopWithMock = async (input) => {
    return runClosedLoop(input, false);
};
exports.runClosedLoopWithMock = runClosedLoopWithMock;
// Entry point for GPT-based closed loop
const runClosedLoopWithGPT = async (input) => {
    return runClosedLoop(input, true);
};
exports.runClosedLoopWithGPT = runClosedLoopWithGPT;
// Shared closed loop logic
const runClosedLoop = async (input, useGPT) => {
    const { material, initialFluence, scanSpeed, targetSize, targetAbsorbance, estimatedTime, maxRetries = 5, } = input;
    const tolerance = 0.1;
    let fluence = initialFluence;
    let retryCount = 0;
    const feedbackHistory = [];
    while (retryCount < maxRetries) {
        const feedback = useGPT
            ? await getFeedbackFromGPT(material, fluence, scanSpeed)
            : generateMockFeedback(targetSize, targetAbsorbance);
        feedbackHistory.push({
            retry: retryCount + 1,
            fluence,
            ...feedback,
        });
        const sizeOK = Math.abs(feedback.currentSize - targetSize) <= tolerance;
        const absorbanceOK = Math.abs(feedback.currentAbsorbance - targetAbsorbance) <= tolerance;
        const timeOK = feedback.elapsedTime <= estimatedTime;
        if (sizeOK && absorbanceOK && timeOK) {
            await prisma.closedLoopRun.create({
                data: {
                    material,
                    initialFluence,
                    scanSpeed,
                    targetSize,
                    targetAbsorbance,
                    estimatedTime,
                    useGpt: useGPT,
                    success: true,
                    finalFluence: fluence,
                    retryCount: retryCount + 1,
                    feedbackHistory,
                },
            });
            return {
                success: true,
                finalFluence: fluence,
                feedbackHistory,
                message: "Closed loop succeeded",
            };
        }
        fluence += 0.1;
        retryCount++;
    }
    await prisma.closedLoopRun.create({
        data: {
            material,
            initialFluence,
            scanSpeed,
            targetSize,
            targetAbsorbance,
            estimatedTime,
            useGpt: useGPT,
            success: false,
            finalFluence: fluence,
            retryCount,
            feedbackHistory,
        },
    });
    return {
        success: false,
        finalFluence: fluence,
        feedbackHistory,
        message: "Closed loop failed after max retries",
    };
};
// Generates pseudo-random feedback (for testing or fallback)
function generateMockFeedback(targetSize, targetAbsorbance) {
    const randomOffset = () => (Math.random() - 0.5) * 0.2;
    return {
        currentSize: targetSize + randomOffset(),
        currentAbsorbance: targetAbsorbance + randomOffset(),
        elapsedTime: Math.random() * 20 + 1,
    };
}
// Calls OpenAI API for realistic estimation
async function getFeedbackFromGPT(material, fluence, scanSpeed) {
    const prompt = `
Material: ${material}
Laser Fluence: ${fluence}
Scan Speed: ${scanSpeed}

Estimate the following in JSON format:
{
  "currentSize": float (nm),
  "currentAbsorbance": float,
  "elapsedTime": float (sec)
}
`;
    const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
    });
    const raw = response.choices[0].message.content || '{}';
    try {
        return JSON.parse(raw);
    }
    catch (err) {
        return generateMockFeedback(45, 0.8); // fallback on parse error
    }
}
