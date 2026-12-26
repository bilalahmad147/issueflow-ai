
export type IssueStatus =
    | "open"
    | "in-progress"
    | "resolved"
    | "closed";

export type IssuePriority =
    | "low"
    | "medium"
    | "high"
    | "critical";

export interface BugReport {
    readonly id: string;
    title: string;
    description: string;
    observedBehaviour?: string;
    expectedBehaviour?: string;
    reproductionSteps?: string[];
    status: IssueStatus;
    priority: IssuePriority;
    isComplete: boolean;
    readonly createdAt: string;
    updatedAt: string;
}

export type CreateBugReport = Pick<
    BugReport,
    | "title"
    | "description"
    | "observedBehaviour"
    | "expectedBehaviour"
    | "reproductionSteps"
    | "priority"
>;

export type UpdateBugReport = Partial<
    Pick<
        BugReport,
        | "title"
        | "description"
        | "observedBehaviour"
        | "expectedBehaviour"
        | "reproductionSteps"
        | "status"
        | "priority"
    >
>;
