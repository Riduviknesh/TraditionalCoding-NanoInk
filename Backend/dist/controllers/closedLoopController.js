"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleClosedLoop = void 0;
const closedLoopService_1 = require("../services/closedLoopService");
const handleClosedLoop = async (req, res) => {
    try {
        const input = req.body;
        if (!input.material || !input.initialFluence || !input.scanSpeed || !input.targetSize || !input.targetAbsorbance || !input.estimatedTime) {
            res.status(400).json({ error: "Missing required input fields" });
            return;
        }
        const result = await (0, closedLoopService_1.runClosedLoop)(input);
        res.status(200).json(result);
    }
    catch (error) {
        console.error("❌ Error in Closed Loop Controller:", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
exports.handleClosedLoop = handleClosedLoop;
