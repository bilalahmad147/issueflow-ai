import type { CreateBugReport } from "./issue.types.js";

export function checkCompleteness(input: CreateBugReport): boolean {
    const requiredFields = [
        input.title,
        input.description,
        input.observedBehaviour,
        input.expectedBehaviour
    ];

    const hasRequiredFields = requiredFields.every(
        field => Boolean(field?.trim())
    );

    const steps = input.reproductionSteps ?? [];
    const hasValidSteps =
        steps.length > 0 &&
        steps.every(step => step.trim().length > 0);

    return hasRequiredFields && hasValidSteps;
}
