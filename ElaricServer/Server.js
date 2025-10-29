import express from "express";
import helmet from "helmet";
import cors from "cors";
import bodyParser from "body-parser";
import rateLimit from "express-rate-limit";
import pino from "pino";
import pinoHttp from "pino-http";


import { PORT, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS, ALLOWED_ORIGINS } from "./Config/Config.js";
import { generateRoute } from "./Routes/GeminiRoutes.js";






const logger = pino({ level: process.env.LOG_LEVEL || "info" });

const app = express();

// Middleware
app.use(helmet());
app.use(bodyParser.json({ limit: "5mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(pinoHttp({ logger }));




// CORS
const corsOptions = {
  origin: (origin, cb) => {
    if (!origin) return cb(null, true); // allow server-to-server
    if (ALLOWED_ORIGINS.includes("*") || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    return cb(new Error("Not allowed by CORS"));
  },
};
app.use(cors(corsOptions));

// Rate limit
app.use(
  rateLimit({
    windowMs: RATE_LIMIT_WINDOW_MS,
    max: RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// routes
app.use("/api/generate", generateRoute);




app.use((err, req, res, next) => {
  req.log && req.log.error && req.log.error(err);
  console.error(err);
  res.status(500).json({ error: err.message || "server error" });
});

app.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});
