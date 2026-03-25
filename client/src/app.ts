import "dotenv/config"
import path from "node:path";
import { fileURLToPath } from "node:url";
import express, { type Request, type Response } from "express";
import { logger } from "./lib/logger.js";
import { requestLogger } from "./middleware/request-logger.js";
import { notesRouter } from "./routes/notes.js";
import { loginRouter } from "./routes/login.js";
import session from "express-session";
import { settings } from "./config/settings.js";
import { authenticate } from "./middleware/authenticate.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = settings.port;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(requestLogger);
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(session({
    secret: "super-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false
    }
}));


app.use("/login", loginRouter);
app.use("/notes", notesRouter);
app.use("/", authenticate, (_req: Request, res: Response) => { res.redirect("/notes") });

app.listen(port, () => {
    logger.info(`notes-client listening on http://localhost:${port}`);
});