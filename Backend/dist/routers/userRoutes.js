"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const asyncHandler_1 = require("../utils/asyncHandler");
const router = (0, express_1.Router)();
router.post('/login', (0, asyncHandler_1.asyncHandler)(userController_1.loginUser));
router.post('/register', (0, asyncHandler_1.asyncHandler)(userController_1.registerUser));
exports.default = router;
