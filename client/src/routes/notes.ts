import { Router } from "express";
import { NotesController } from "../controller/notes.js";
import { authenticate } from "../middleware/authenticate.js";

export const notesRouter = Router();

const notesController = new NotesController();

notesRouter.use(authenticate);

notesRouter.get("/", notesController.homePage);
notesRouter.get("/new", notesController.createNotePage);
notesRouter.get("/:slug", notesController.noteDetailsPage);

notesRouter.post("/", notesController.createNote);
notesRouter.post("/:slug/delete", notesController.deleteNote);
