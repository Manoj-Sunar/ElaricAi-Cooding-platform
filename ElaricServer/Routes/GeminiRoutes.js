import express from "express";
import { CreateUI } from "../Controllers/GeminiGenerate.js";

export const generateRoute =express.Router();

generateRoute.post("/",CreateUI);