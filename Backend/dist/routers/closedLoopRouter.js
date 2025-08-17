"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const closedLoopMockController_1 = require("../controllers/closedLoopMockController");
const closedLoopGPTController_1 = require("../controllers/closedLoopGPTController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
router.post('/mock', authMiddleware_1.authenticateToken, closedLoopMockController_1.handleClosedLoopMock);
router.post('/gpt', authMiddleware_1.authenticateToken, closedLoopGPTController_1.handleClosedLoopGPT);
exports.default = router;
