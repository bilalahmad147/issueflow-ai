import assert from "node:assert/strict";
import {
    createReport,
    getAllReports,
    getReportById,
    getReportsByStatus,
    updateReport,
    deleteReport
} from "./issue.service.js";

async function main(): Promise<void> {
    const steps = ["Open login page", "Enter credentials", "Click login"];
    const input = {
        title: "Login button not working",
        description: "User cannot log in",
        observedBehaviour: "Nothing happens",
        expectedBehaviour: "User logs in",
        reproductionSteps: steps,
        priority: "high" as const
    };

    const report = await createReport(input);
    assert.equal(report.isComplete, true);
    assert.equal(report.status, "open");
    const incomplete = await createReport({ ...input, expectedBehaviour: "" });
    assert.equal(incomplete.isComplete, false);
    const blankSteps = await createReport({ ...input, reproductionSteps: [" "] });
    assert.equal(blankSteps.isComplete, false);

    const id = report.id;
    steps[0] = "Changed input";
    report.title = "Changed return value";
    report.reproductionSteps?.push("Changed returned steps");
    assert.equal((await getReportById(id))?.title, input.title);
    assert.deepEqual((await getReportById(id))?.reproductionSteps,
        ["Open login page", "Enter credentials", "Click login"]);

    const all = await getAllReports();
    assert.equal(all.length, 3);
    all[0].title = "Changed list";
    const found = await getReportById(id);
    assert.ok(found);
    found.title = "Changed lookup";
    const open = await getReportsByStatus("open");
    assert.equal(open.length, 3);
    open[0].title = "Changed filtered report";
    assert.equal((await getReportById(id))?.title, input.title);
    assert.deepEqual(await getReportsByStatus("closed"), []);
    assert.equal(await getReportById("missing"), undefined);

    const replacementSteps = ["Reproduce login error"];
    const updates = {
        title: "Updated login error",
        expectedBehaviour: "Login succeeds",
        reproductionSteps: replacementSteps,
        status: "resolved" as const,
        id: "forbidden",
        createdAt: "forbidden",
        isComplete: false
    };
    const updated = await updateReport(incomplete.id, updates);
    assert.ok(updated);
    assert.equal(updated.id, incomplete.id);
    assert.equal(updated.createdAt, incomplete.createdAt);
    assert.equal(updated.title, updates.title);
    assert.equal(updated.isComplete, true);
    assert.equal(updated.status, "resolved");
    assert.ok(Number.isFinite(Date.parse(updated.updatedAt)));
    assert.ok(Date.parse(updated.updatedAt) >= Date.parse(incomplete.updatedAt));
    replacementSteps.push("Changed update input");
    updated.reproductionSteps?.push("Changed update result");
    assert.deepEqual((await getReportById(incomplete.id))?.reproductionSteps,
        ["Reproduce login error"]);
    assert.equal((await getReportsByStatus("resolved")).length, 1);
    assert.equal((await getReportsByStatus("open")).length, 2);
    assert.equal((await updateReport(incomplete.id, { expectedBehaviour: " " }))?.isComplete, false);
    assert.equal(await updateReport("missing", { title: "Missing" }), undefined);

    assert.equal(await deleteReport(id), true);
    assert.equal(await getReportById(id), undefined);
    assert.equal(await deleteReport(id), false);
    assert.equal((await getAllReports()).length, 2);
    console.log("All issue service assertions passed.");
}

main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
});
