import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend API is running."
    });
});

app.use("/book", bookRoutes);
app.use("/user", userRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route not found."
    });
});

app.use((error, req, res, next) => {
    console.error(error);

    if (error instanceof SyntaxError && error.status === 400) {
        return res.status(400).json({
            success: false,
            error: "Invalid JSON request body."
        });
    }

    res.status(500).json({
        success: false,
        error: "Internal Server Error."
    });
});

const PORT = Number(process.env.PORT || 3000);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});