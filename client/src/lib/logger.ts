import pino from "pino";
import { settings } from "../config/settings.js";

const isProduction = process.env.NODE_ENV === "production";

export const logger = pino({
    level: settings.log_level,
    ...(isProduction ? {} : {
        transport: {
            target: "pino-pretty",
            options: {
                colorize: true,
                translateTime: "SYS:standard",
                ignore: "pid,hostname"
            }
        }
    })
});