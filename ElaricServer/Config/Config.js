import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const SUPABASE_URL = process.env.SUPABASE_URL;
export const SUPABASE_KEY = process.env.SUPABASE_KEY;
export const GROQ_MODEL=process.env.GROQ_MODEL;
export const GROQ_API_KEY=process.env.GROQ_API_KEY;
export const PROVIDER=process.env.PROVIDER || "groq";
export const RATE_LIMIT_MAX = parseInt(process.env.RATE_LIMIT_MAX || "60", 10);
export const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || "60000", 10);

export const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "*").split(",");
