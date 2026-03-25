import { Router } from "express";
import { NotesService } from "../services/notes.js";
import { NotesController } from "../controller/notes.js";
import { authenticate } from "../middleware/authenticate.js";

export const notesRouter = Router();

const notesService = new NotesService();
const notesController = new NotesController(notesService);

notesRouter.use(authenticate);

notesRouter.get("/", notesController.getAllNotes);
notesRouter.get("/:slug", notesController.getNote);
notesRouter.post("/", notesController.createNote);
notesRouter.delete("/:slug", notesController.deleteNote);