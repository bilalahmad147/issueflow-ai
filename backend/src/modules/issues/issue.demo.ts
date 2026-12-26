
import {
    createReport,
    getAllReports,
    getReportById
} from "./issue.service.js";

async function main(): Promise<void> {
    const report = await createReport({
        title: "Login button not working",
        description: "User cannot log in",
        observedBehaviour: "Nothing happens",
        expectedBehaviour: "User logs in",
        reproductionSteps: [
            "Open login page",
            "Enter credentials",
            "Click login"
        ],
        priority: "high"
    });

    console.log("Created report:", report);

    const reports = await getAllReports();

    console.log("Total reports:", reports.length);

    const found = await getReportById(report.id);

    console.log("Found report:", found?.title);
}

main().catch(console.error);
