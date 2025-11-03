import express, { Request, Response } from "express";
import { logger } from "./utils/logger";

const app = express();
const PORT = process.env.PORT || 3000;

// Body parser for JSON
app.use(express.json());

// CORS headers
app.use((req: Request, res: Response, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

// routes
app.use("/api/v1", require("./routes").default);

// Root endpoint
app.get("/", async (req: Request, res: Response) => {
  res.json({
    message: "Welcome to the Zinema REST API",
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Start the server
app.listen(PORT, () => {
  logger.info(`Server is running on http://localhost:${PORT}`);
});
