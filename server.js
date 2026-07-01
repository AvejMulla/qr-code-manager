const express = require("express");

const app = express();

app.use(express.json());

// Routes
const qrRoutes = require("./routes/qrRoutes");
app.use("/api/qr", qrRoutes);

// Error Middleware
const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});