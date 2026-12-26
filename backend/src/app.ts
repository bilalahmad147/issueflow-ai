
import express from "express";
import type { Request, Response } from "express";
import type { ApiResponse } from "./types/api-response.js";

const app = express();

app.use(express.json());

interface HealthData {
    status: "healthy";
    timestamp: string;
}

app.get(
    "/health",
    (
        req: Request,
        res: Response<ApiResponse<HealthData>>
    ): void => {
        res.status(200).json({
            success: true,
            message: "IssueFlow AI API is running",
            data: {
                status: "healthy",
                timestamp: new Date().toISOString()
            }
        });
    }
);

export default app;
