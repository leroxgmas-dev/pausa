/* Configuración de Respira.
   Las claves públicas de Supabase pueden estar en el navegador si RLS está activo.
   NUNCA pongas aquí service_role, contraseñas de administración ni claves de Gemini. */
window.PAUSA_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  aiEndpoint: "",
  appName: "Respira",
  demoAdminEmail: "admin@respira.demo",
  demoAdminPassword: "Respira2026"
};
window.PAUSA_CONFIG.isBackendConfigured = function () {
  return Boolean(this.supabaseUrl && this.supabaseAnonKey &&
    this.supabaseUrl.indexOf("TU-PROYECTO") === -1 &&
    this.supabaseAnonKey.indexOf("TU_CLAVE") === -1);
};
window.PAUSA_CONFIG.getAiEndpoint = function () {
  if (this.aiEndpoint) return this.aiEndpoint;
  if (this.isBackendConfigured()) return this.supabaseUrl.replace(/\/$/, "") + "/functions/v1/pausa-ai";
  return "";
};
