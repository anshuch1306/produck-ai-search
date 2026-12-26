

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const findRoutes = require("./routes/find.routes");
const inspectRoutes = require("./routes/inspect.routes");
const openRoutes = require("./routes/open.routes");
app.use(cors());
app.use(express.json());
app.use("/find", findRoutes);
app.use("/inspect", inspectRoutes);
app.use("/open", openRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "produck-ai-search backend"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});

// Start server only when running directly
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
