import dotenv from "dotenv";
dotenv.config();

// Convert secret into Uint8aArray
export const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);
