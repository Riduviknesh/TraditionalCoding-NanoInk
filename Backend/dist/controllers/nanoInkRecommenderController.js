"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRecommendation = void 0;
const nanoInkRecommenderService_1 = require("../services/nanoInkRecommenderService");
const getRecommendation = async (req, res) => {
    try {
        const result = await (0, nanoInkRecommenderService_1.generateInkRecommendation)(req.body);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.getRecommendation = getRecommendation;
