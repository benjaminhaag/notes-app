
export interface HealthStatus {
    status: "ok";
    service: string;
    timestamp: string;
    uptime: number;
}

export class HealthService {
    getHealth(): HealthStatus {
        return {
            status: "ok",
            service: "notes-api",
            timestamp: new Date().toDateString(),
            uptime: process.uptime(),
        }
    }
}