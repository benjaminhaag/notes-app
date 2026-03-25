
export interface Note {
    title: string;
    content: string;
    slug: string;
    keycloakId?: string;
    createdAt: string;
}

export interface CreateNoteInput {
    title: string;
    content: string;
}

export interface AttachKeycloakIdInput {
    keycloakId: string;
}