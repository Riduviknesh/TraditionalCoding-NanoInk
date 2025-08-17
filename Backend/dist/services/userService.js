"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma = new client_1.PrismaClient();
const register = async (body) => {
    const { name, username, password, reenterPassword } = body;
    if (!name || !username || !password || !reenterPassword) {
        return { status: 400, data: { message: 'All fields are required.' } };
    }
    if (password !== reenterPassword) {
        return { status: 400, data: { message: 'Passwords do not match.' } };
    }
    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) {
        return { status: 409, data: { message: 'Username already exists.' } };
    }
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const user = await prisma.user.create({
        data: { name, username, password: hashedPassword }
    });
    return {
        status: 201,
        data: {
            message: 'Registered successfully.',
            user: {
                id: user.id,
                name: user.name,
                username: user.username
            }
        }
    };
};
exports.register = register;
const login = async (body) => {
    const { username, password } = body;
    if (!username || !password) {
        return { status: 400, data: { message: 'Username and password are required.' } };
    }
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user || !(await bcryptjs_1.default.compare(password, user.password))) {
        return { status: 401, data: { message: 'Invalid credentials.' } };
    }
    const token = jsonwebtoken_1.default.sign({ userId: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return {
        status: 200,
        data: {
            message: 'Login successful.',
            token,
            user: {
                id: user.id,
                name: user.name,
                username: user.username
            }
        }
    };
};
exports.login = login;
