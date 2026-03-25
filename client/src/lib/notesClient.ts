import type { AxiosInstance } from "axios";
import axios from "axios";
import type { Note } from "../models/note.js";

export class NotesClient {
    private readonly client: AxiosInstance;

    constructor(baseURL: string) {
        this.client = axios.create({
            baseURL,
            headers: {
                "Content-Type": "application/json"
            }
        });
        this.client.interceptors.request.use((config) => {
            return config;
        });
        this.client.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response) {
                    const message =
                        error.response.data?.error ??
                        `API error: ${error.response.status}`;

                    return Promise.reject(error);
                }

                return Promise.reject(error);
            }
        );
    }

    async getAllNotes({ access_token }: any): Promise<Note[]> {
        return (await this.client.get("/", {
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        })).data;
    }

    async getNote(slug: string, { access_token }: any): Promise<Note> {
        return (await this.client.get(`/${slug}`, {
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        })).data;
    }

    async createNote({ title, content }: { title: string, content: string}, { access_token }: any): Promise<Note> {
        return (await this.client.post("/",{title, content},{
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        })).data;
    }

    async deleteNote(slug: string, { access_token }: any): Promise<Note> {
        return (await this.client.delete(`/${slug}`, {
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        })).data;
    }
}