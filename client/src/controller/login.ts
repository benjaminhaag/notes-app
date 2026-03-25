import type { Request, Response } from "express"
import { logger } from "../lib/logger.js";
import axios from "axios";
import { settings } from "../config/settings.js";


export class LoginController {
    loginPage = async (req: Request, res: Response): Promise<void> => {
        const code = req.query.code as (string | undefined);

        if (code) {
            logger.debug(code);
            const params = new URLSearchParams();
            params.append("grant_type", "authorization_code");
            params.append("client_id", settings.keycloak.clientId);
            params.append("code", code);
            params.append("redirect_uri", "http://localhost:3000/login");

            const result = await axios.post(
                settings.keycloak.tokenUrl,
                params,
                {
                    auth: {
                        username: settings.keycloak.clientId,
                        password: settings.keycloak.clientSecret
                    },
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    }
                }
            )

            const tokens = result.data;

            req.session!.tokens = tokens;

            res.redirect('/notes');
            return;
        }

        res.render("pages/login", {
            title: "Log In",
            keycloak_url: "localhost:8080",
            keycloak_realm: "lab",
            keycloak_client_id: "notes-client",
            keycloak_redirect_uri: "http://localhost:3000/login"
        });
    };

}