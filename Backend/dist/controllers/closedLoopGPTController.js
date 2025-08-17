"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleClosedLoopGPT = void 0;
const closedLoopService_1 = require("../services/closedLoopService");
const handleClosedLoopGPT = async (req, res) => {
    try {
        const input = req.body;
        if (!input.material || !input.initialFluence || !input.scanSpeed || !input.targetSize || !input.targetAbsorbance || !input.estimatedTime) {
            res.status(400).json({ error: "Missing required input fields" });
            return;
        }
        const result = await (0, closedLoopService_1.runClosedLoopWithGPT)(input);
        res.status(200).json(result);
    }
    catch (error) {
        console.error("❌ Error in Closed Loop GPT Controller:", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
exports.handleClosedLoopGPT = handleClosedLoopGPT;
