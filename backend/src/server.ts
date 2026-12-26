
import app from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);

if (
    !Number.isInteger(PORT) ||
    PORT < 1 ||
    PORT > 65535
) {
    throw new Error("Invalid server port");
}

app.listen(PORT, () => {
    console.log(
        `IssueFlow AI API running on http://localhost:${PORT}`
    );
});
