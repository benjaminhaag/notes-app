import type { Request, Response } from "express";
import type { NotesService } from "../services/notes.js";
import type { CreateNoteInput } from "../models/note.js";


export class NotesController {
    constructor(private readonly notesService: NotesService) {}

    getAllNotes = (_req: Request, res: Response): void => {
        const notes = this.notesService.getAll();
        res.status(200).json(notes.map(note => ({title: note.title, slug: note.slug})));
    };

    getNote = (req: Request, res: Response): void => {
        const slug = req.params.slug as string;

        const note = this.notesService.get(slug);
        if (!note) {
            res.status(404).json({
               error: "Note not found", 
            });
            return;
        }

        res.status(200).json(note);

    }

    createNote = (req: Request, res: Response): void => {
        const { title, content } = req.body as CreateNoteInput;
        const note = this.notesService.create({
            title,
            content
        });
        res.status(201).json(note);
    }

    deleteNote = (req: Request, res: Response): void => {
        const slug = req.params.slug as string;

        const deleted = this.notesService.delete(slug);
        if (!deleted) {
            res.status(404).json({
                error: "Note not found",
            });
            return;
        }

        res.status(204).send();
    }
}