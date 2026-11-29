// Inicio de sesión del panel de edición (Sveltia CMS) con GitHub, alojado en Netlify
// para que no dependa de las direcciones de Cloudflare que se bloquean durante los partidos.
// La lógica está en sveltia-cms-auth.mjs (proyecto sveltia/sveltia-cms-auth, licencia MIT).
import worker from "./sveltia-cms-auth.mjs";

const env = () => ({
  ALLOWED_DOMAINS: [
    "asociacionpanyagua.org",
    "www.asociacionpanyagua.org",
    "asociacionpanyagua.pages.dev",
    "localhost",
  ].join(","),
  GITHUB_CLIENT_ID: "Ov23liOS6xCQCSjN2F7C",
  // La clave secreta se guarda en Netlify → Configuración del proyecto → Variables de entorno.
  GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
});

export default (request) => worker.fetch(request, env());

export const config = {
  path: ["/auth", "/callback", "/oauth/authorize", "/oauth/redirect", "/oauth/access_token"],
};
