import { randomUUID } from "node:crypto";

import type {
    BugReport,
    CreateBugReport,
    IssueStatus,
    UpdateBugReport
} from "./issue.types.js";

const reports: BugReport[] = [];

export function checkCompleteness(input: CreateBugReport): boolean {
    return Boolean(
        input.title.trim() &&
        input.description.trim() &&
        input.observedBehaviour?.trim() &&
        input.expectedBehaviour?.trim() &&
        input.reproductionSteps?.length &&
        input.reproductionSteps.every(step => step.trim().length > 0)
    );
}

export async function createReport(input: CreateBugReport): Promise<BugReport> {
    const now = new Date().toISOString();
    const report: BugReport = {
        title: input.title,
        description: input.description,
        observedBehaviour: input.observedBehaviour,
        expectedBehaviour: input.expectedBehaviour,
        reproductionSteps: structuredClone(input.reproductionSteps),
        priority: input.priority,
        id: randomUUID(),
        status: "open",
        isComplete: checkCompleteness(input),
        createdAt: now,
        updatedAt: now
    };

    reports.push(report);
    return structuredClone(report);
}

export async function getAllReports(): Promise<BugReport[]> {
    return structuredClone(reports);
}

export async function getReportById(id: string): Promise<BugReport | undefined> {
    const report = reports.find(report => report.id === id);
    return report ? structuredClone(report) : undefined;
}

export async function getReportsByStatus(status: IssueStatus): Promise<BugReport[]> {
    return structuredClone(reports.filter(report => report.status === status));
}

export async function deleteReport(id: string): Promise<boolean> {
    const index = reports.findIndex(report => report.id === id);
    if (index === -1) return false;

    reports.splice(index, 1);
    return true;
}

export async function updateReport(
    id: string,
    updates: UpdateBugReport
): Promise<BugReport | undefined> {
    const index = reports.findIndex(report => report.id === id);
    const existing = reports[index];
    if (!existing) return undefined;

    // Explicitly allow only editable fields. Undefined leaves a field unchanged.
    const updated: BugReport = {
        ...existing,
        title: updates.title ?? existing.title,
        description: updates.description ?? existing.description,
        observedBehaviour: updates.observedBehaviour ?? existing.observedBehaviour,
        expectedBehaviour: updates.expectedBehaviour ?? existing.expectedBehaviour,
        reproductionSteps: structuredClone(updates.reproductionSteps ?? existing.reproductionSteps),
        status: updates.status ?? existing.status,
        priority: updates.priority ?? existing.priority,
        updatedAt: new Date().toISOString()
    };

    updated.isComplete = checkCompleteness(updated);
    reports[index] = updated;
    return structuredClone(updated);
}
