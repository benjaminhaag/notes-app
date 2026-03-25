import express from "express";
import { logger } from "./lib/logger.js";
import { requestLogger } from "./middleware/request-logger.js";
import { healthRouter } from "./routes/health.js";
import { notesRouter } from "./routes/notes.js";
import { settings } from "./config/settings.js";

const app = express();
const port = settings.port;

app.use(requestLogger);
app.use(express.json());

app.use('/health', healthRouter);
app.use('/api/notes', notesRouter);

app.listen(port, () => {
    logger.info(`notes-api listening on http://localhost:${port}`);
});