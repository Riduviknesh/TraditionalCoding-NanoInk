"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userRoutes_1 = __importDefault(require("./userRoutes"));
const nanoInkRouter_1 = __importDefault(require("./nanoInkRouter"));
const closedLoopRouter_1 = __importDefault(require("./closedLoopRouter"));
const router = (0, express_1.Router)();
router.use('/auth', userRoutes_1.default);
router.use('/nanoink', nanoInkRouter_1.default);
router.use('/closedloop', closedLoopRouter_1.default);
exports.default = router;
