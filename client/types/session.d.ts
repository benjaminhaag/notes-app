import "express-session";

declare module "express-session" {
    interface SessionData {
        tokens?: {
            access_token: string;
            refresh_token: string;
            id_token: string;
        }
    }
}