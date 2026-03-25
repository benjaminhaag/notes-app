import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { settings } from "../config/settings.js";

export async function authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        logger.info("No access token");
        res.status(401).send('No access token');
        return;
    }

    const token = authHeader.split(' ')[1]!;
    logger.debug(`Token: ${token}`);

    logger.debug(settings.keycloak.certsUrl);
    const jwks = createRemoteJWKSet(new URL(settings.keycloak.certsUrl));

    try {
        const { payload } = await jwtVerify(token, jwks, {
            audience: settings.keycloak.clientId,
            issuer: settings.keycloak.realmUrl
        });
        req.user = payload;

        next();
        return;

    } catch(err) {
        logger.error(err);
        return res.status(500).send({ message: 'Unknown Server Error' });
    }
}