import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // ✅ Added CORS import
import appRoutes from "./routers/appRoutes";
import { loginLimiter } from "./middleware/rateLimiter";

dotenv.config();

const app = express();

app.use(express.json());

// ✅ Enable CORS (default allows all origins)
app.use(cors());

// Optionally, for more control:
// app.use(cors({
//   origin: "http://localhost:5173", // Your frontend port (React/Vite)
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

// Your API routes
app.use("/api", appRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
