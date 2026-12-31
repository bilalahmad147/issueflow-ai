
import express from "express";
import type { Request, Response } from "express";
import type { ApiResponse } from "./types/api-response.js";

import { getAllReports, getReportById } from "./modules/issues/issue.service.js";
import type { BugReport } from "./modules/issues/issue.types.js";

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

app.get(
    "/api/issues",
    async (
        _req: Request,
        res: Response<ApiResponse<BugReport[]>>
    ): Promise<void> => {
        const reports = await getAllReports();

        res.status(200).json({
            success: true,
            message: "Reports retrieved successfully",
            data: reports
        });
    }
);

app.get(
    "/api/issues/:id",
    async (
        req: Request<{ id: string }>,
        res: Response<ApiResponse<BugReport | null>>
    ): Promise<void> => {
        const report = await getReportById(req.params.id);

        if (!report) {
            res.status(404).json({
                success: false,
                message: "Report not found",
                data: null
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Report retrieved successfully",
            data: report
        });
    }
);

export default app;
