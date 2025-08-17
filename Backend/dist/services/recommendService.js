"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generate = void 0;
const fluidNumbers_1 = require("../utils/fluidNumbers");
const waveformUtils_1 = require("../utils/waveformUtils");
const dropletPredictor_1 = require("../utils/dropletPredictor");
const stabilityChecker_1 = require("../utils/stabilityChecker");
const generate = async (input) => {
    const { inkProperties, nozzle, desiredDroplet } = input;
    const suppressSatellite = inkProperties.suppressSatellite;
    const fluidNumbers = (0, fluidNumbers_1.calculateOhReWe)(inkProperties, nozzle);
    const initialWaveform = (0, waveformUtils_1.generateWaveform)(inkProperties);
    let waveform = initialWaveform;
    let predictedDroplet = (0, dropletPredictor_1.predictDroplet)(waveform, inkProperties);
    let isStable = (0, stabilityChecker_1.checkStability)(predictedDroplet, desiredDroplet, suppressSatellite);
    let attempts = 0;
    const MAX_ATTEMPTS = 3;
    while (!isStable && attempts < MAX_ATTEMPTS) {
        waveform = (0, waveformUtils_1.generateWaveform)(inkProperties, attempts + 1);
        predictedDroplet = (0, dropletPredictor_1.predictDroplet)(waveform, inkProperties);
        isStable = (0, stabilityChecker_1.checkStability)(predictedDroplet, desiredDroplet, suppressSatellite);
        attempts++;
    }
    return {
        printabilityCheck: fluidNumbers,
        initialWaveform,
        predictedDroplet,
        isStable,
        finalRecommendation: {
            waveform,
            droplet: predictedDroplet
        }
    };
};
exports.generate = generate;
