"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requiresUpdate = requiresUpdate;
exports.refineWaveform = refineWaveform;
function requiresUpdate(rating) {
    const triggerRatings = ['Too small', 'Too slow', 'Unstable'];
    return triggerRatings.includes(rating);
}
function refineWaveform(waveform, rating) {
    const newWaveform = { ...waveform };
    if (rating === 'Too small') {
        newWaveform.peakPressure_Pa += 5000;
    }
    if (rating === 'Too slow') {
        newWaveform.peakPressure_Pa += 3000;
        newWaveform.riseTime_us += 0.5;
    }
    if (rating === 'Unstable') {
        newWaveform.fallTime_us += 2;
        newWaveform.negativePeakPressure_Pa -= 2000;
    }
    return newWaveform;
}
