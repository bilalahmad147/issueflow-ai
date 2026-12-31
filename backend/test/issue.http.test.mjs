import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";

import app from "../dist/app.js";
import { createReport, deleteReport } from "../dist/modules/issues/issue.service.js";

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    server.close();
    await once(server, "close");
});

async function getJson(path, expectedStatus) {
    const response = await fetch(baseUrl + path);
    assert.equal(response.status, expectedStatus);
    assert.match(response.headers.get("content-type"), /^application\/json\b/);
    return response.json();
}

test("GET /health still reports a healthy API", async () => {
    const body = await getJson("/health", 200);
    assert.equal(body.success, true);
    assert.equal(body.data.status, "healthy");
    assert.ok(Number.isFinite(Date.parse(body.data.timestamp)));
});

test("GET /api/issues returns an empty array on a fresh server", async () => {
    assert.deepEqual(await getJson("/api/issues", 200), {
        success: true,
        message: "Reports retrieved successfully",
        data: []
    });
});

test("GET /api/issues/:id returns a JSON 404 for a missing report", async () => {
    assert.deepEqual(await getJson("/api/issues/missing", 404), {
        success: false,
        message: "Report not found",
        data: null
    });
});

// The app and the tests share the same in-memory service in this process.
async function seedReport(t, title) {
    const report = await createReport({
        title,
        description: "The button does not respond.",
        observedBehaviour: "The page stays open.",
        expectedBehaviour: "The form submits.",
        reproductionSteps: ["Click submit"],
        priority: "high"
    });
    t.after(() => deleteReport(report.id));
    return report;
}

test("GET /api/issues lists the stored reports", async (t) => {
    const report = await seedReport(t, "Login form stalls");
    assert.deepEqual(await getJson("/api/issues", 200), {
        success: true,
        message: "Reports retrieved successfully",
        data: [report]
    });
});

test("GET /api/issues/:id returns the requested report among multiple reports", async (t) => {
    await seedReport(t, "Login form stalls");
    const report = await seedReport(t, "Registration form stalls");
    assert.deepEqual(await getJson(`/api/issues/${report.id}`, 200), {
        success: true,
        message: "Report retrieved successfully",
        data: report
    });
});
