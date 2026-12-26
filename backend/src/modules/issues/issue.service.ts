
import { randomUUID } from "node:crypto";

import type {
    BugReport,
    CreateBugReport
} from "./issue.types.js";

const reports: BugReport[] = [];

export function checkCompleteness(
    input: CreateBugReport
): boolean {
    return Boolean(
        input.title.trim() &&
        input.description.trim() &&
        input.observedBehaviour?.trim() &&
        input.expectedBehaviour?.trim() &&
        input.reproductionSteps?.length &&
        input.reproductionSteps.every(
            step => step.trim().length > 0
        )
    );
}

export async function createReport(
    input: CreateBugReport
): Promise<BugReport> {
    const now = new Date().toISOString();

    const report: BugReport = {
        ...input,
        id: randomUUID(),
        status: "open",
        isComplete: checkCompleteness(input),
        createdAt: now,
        updatedAt: now
    };

    reports.push(report);

    return report;
}

export async function getAllReports():
    Promise<BugReport[]> {
    return [...reports];
}

export async function getReportById(
    id: string
): Promise<BugReport | undefined> {
    return reports.find(
        report => report.id === id
    );
}
