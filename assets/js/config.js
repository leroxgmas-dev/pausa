/* Configuración de Respira.
   La clave publishable de Supabase es pública y está protegida por RLS.
   NUNCA pongas aquí service_role, contraseñas de administración ni claves de Gemini. */
window.PAUSA_CONFIG = {
  supabaseUrl: "https://vjylgnubbxqvzlwptkfm.supabase.co",
  supabaseAnonKey: "sb_publishable_fUxfHUOAwkEPYGntdodQAg_wwQo5rGh",
  aiEndpoint: "",
  appName: "Respira",
  demoAdminEmail: "admin@respira.demo",
  demoAdminPassword: "Respira2026"
};
window.PAUSA_CONFIG.isBackendConfigured = function () {
  return Boolean(this.supabaseUrl && this.supabaseAnonKey);
};
window.PAUSA_CONFIG.getAiEndpoint = function () {
  if (this.aiEndpoint) return this.aiEndpoint;
  if (this.isBackendConfigured()) return this.supabaseUrl.replace(/\/$/, "") + "/functions/v1/pausa-ai";
  return "";
};
