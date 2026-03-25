import type { AttachKeycloakIdInput, CreateNoteInput, Note } from "../models/note.js";


export class NotesService {
    private readonly notes: Note[] = [];

    getAll(): Note[] {
        return [...this.notes];
    }

    get(slug: string): Note | undefined {
        return this.notes.find((note) => note.slug === slug);
    }

    create(input: CreateNoteInput): Note {
        const now = new Date().toDateString();
        const slug = this.createUniqueSlug(input.title);

        const note: Note = {
            ...input,
            slug,
            createdAt: now
        };

        this.notes.push(note);

        return note;
    }

    attachKeycloakId(slug: string, input: AttachKeycloakIdInput): Note | undefined {
        const note = this.get(slug);
        if (!note) return undefined;
        note.keycloakId = input.keycloakId;
        return note;
    }

    delete(slug: string): Note | undefined {
        const index = this.notes.findIndex((note) => note.slug === slug);
        if (index === -1) {
            return undefined;
        }

        return this.notes.splice(index, 1)[0];
    }

    private createUniqueSlug(title: string): string {
        const baseSlug = this.slugify(title);
        let slug = baseSlug;
        let counter = 1;
        while (this.slugExists(slug)) {
            slug = `${baseSlug}-${counter++}`;
        }

        return slug;
    }

    private slugExists(slug: string) {
        return this.notes.some((note) => note.slug === slug);
    }

    private slugify(value: string): string {
        const slug = value
            .trim()
            .toLowerCase()
            .normalize("NFKD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-");

        return slug || "note";
    }
}