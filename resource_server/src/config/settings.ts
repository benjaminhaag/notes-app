import "dotenv/config"

const KEYCLOAK_URL = process.env.KEYCLOAK_URL;
const KEYCLOAK_REALM = process.env.KEYCLOAK_REALM;
const KEYCLOAK_CLIENT_ID = process.env.KEYCLOAK_CLIENT_ID;
const KEYCLOAK_CLIENT_SECRET = process.env.KEYCLOAK_CLIENT_SECRET;

const KEYCLOAK_REALM_URL = `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}`;
const KEYCLOAK_TOKEN_URL = `${KEYCLOAK_REALM_URL}/protocol/openid-connect/token`;
const KEYCLOAK_CERTS_URL = `${KEYCLOAK_REALM_URL}/protocol/openid-connect/certs`;
const KEYCLOAK_RESOURCE_SET_URL = `${KEYCLOAK_REALM_URL}/authz/protection/resource_set`;
const KEYCLOAK_PERMISSION_URL = `${KEYCLOAK_REALM_URL}/authz/protection/permission`;


export const settings = {
    port: Number(process.env.PORT) || 3001,
    log_level: process.env.LOG_LEVEL || "info",
    keycloak: {
        url: `${KEYCLOAK_URL}`,
        realm: `${KEYCLOAK_REALM}`,
        clientId: `${KEYCLOAK_CLIENT_ID}`,
        clientSecret: `${KEYCLOAK_CLIENT_SECRET}`,
        realmUrl: KEYCLOAK_REALM_URL,
        tokenUrl: KEYCLOAK_TOKEN_URL,
        certsUrl: KEYCLOAK_CERTS_URL,
        resourceSetUrl: KEYCLOAK_RESOURCE_SET_URL,
        permissionUrl: KEYCLOAK_PERMISSION_URL,
    }
}