import type { Request, Response } from "express"
import { NotesClient } from "../lib/notesClient.js";
import { logger } from "../lib/logger.js";
import axios, { Axios, AxiosError } from "axios";

const notesClient = new NotesClient(
    process.env.NOTES_API_URL ?? "http://localhost:3001/api/notes"
);

export class NotesController {
    homePage = async (req: Request, res: Response): Promise<void> => {
        try {
            const notes = await notesClient.getAllNotes(req.session?.tokens);
            res.render("pages/home", {
                title: "Notes",
                notes,
            });
        } catch(e) {
            if(axios.isAxiosError(e)) {
                if (e.status === 401) {
                    req.session.destroy((err) => {
                        if (err) {
                            logger.error("Could not log out");
                        }
                        res.clearCookie("connect.sid");
                        res.redirect('/login');
                    });
                    return;
                }
            }
            logger.error(e);
            res.status(500).send("Unknown Server Error");
        }
    };

    createNotePage = (_req: Request, res: Response): void => {
        res.render("pages/create-note", {
            title: "Create note",
            error: null,
            values: {
                title: "",
                content: "",
            }
        });
    };

    noteDetailsPage = async (req: Request, res: Response): Promise<void> => {
        const slug = req.params.slug as string;
        const note = await notesClient.getNote(slug, req.session?.tokens);
        res.render("pages/note", {
            title: slug,
            note,
        });
    };

    createNote = async (req: Request, res: Response): Promise<void> => {
        const title = req.body.title as string;
        const content = req.body.content as string;

        if (!title || !content) {
            res.status(400).render("pages/create-note", {
                title: "Create note",
                error: "Title and content are required",
                values: {
                    title,
                    content,
                },
            });
            return;
        }

        const note = await notesClient.createNote({
            title,
            content,
        }, req.session?.tokens);

        res.redirect(`/notes/${note.slug}`);
  };

    deleteNote = async (req: Request, res: Response): Promise<void> => {
        const slug = req.params.slug as string;

        await notesClient.deleteNote(slug, req.session?.tokens);

        res.redirect("/");
    };

}