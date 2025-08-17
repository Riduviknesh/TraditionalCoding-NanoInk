"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processFeedback = void 0;
const refineUtils_1 = require("../utils/refineUtils");
const dropletPredictor_1 = require("../utils/dropletPredictor");
const stabilityChecker_1 = require("../utils/stabilityChecker");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const processFeedback = async (body, userId) => {
    const { rating, comments, waveform, droplet, inkProperties, nozzle, desiredDroplet, } = body;
    if (!rating || typeof rating !== "string") {
        throw new Error("Feedback rating is required and must be a string.");
    }
    const saved = await prisma.feedback.create({
        data: {
            userId,
            rating,
            comments,
            waveform,
            droplet,
            inkProperties,
            nozzle,
            desiredDroplet,
        },
    });
    if (!waveform || !droplet || !inkProperties || !(0, refineUtils_1.requiresUpdate)(rating)) {
        return {
            message: "Feedback recorded successfully.",
            data: {
                feedbackId: saved.id,
                userId,
                storedAt: saved.createdAt,
            },
        };
    }
    const refinedWaveform = (0, refineUtils_1.refineWaveform)(waveform, rating);
    const updatedDroplet = (0, dropletPredictor_1.predictDroplet)(refinedWaveform, inkProperties);
    const isStable = (0, stabilityChecker_1.checkStability)(updatedDroplet, desiredDroplet, true);
    return {
        message: "Feedback recorded and updated recommendation generated.",
        data: {
            feedbackId: saved.id,
            userId,
            storedAt: saved.createdAt,
        },
        updatedRecommendation: {
            waveform: refinedWaveform,
            droplet: updatedDroplet,
            isStable,
        },
    };
};
exports.processFeedback = processFeedback;
