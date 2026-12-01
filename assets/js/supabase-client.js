(function () {
  "use strict";
  var cfg = window.PAUSA_CONFIG || {};
  var client = null;
  var STORAGE_KEY = "pausa_requests_v1";
  var DEMO_SESSION_KEY = "pausa_demo_session";

  function isConfigured() {
    return Boolean(cfg.isBackendConfigured && cfg.isBackendConfigured() &&
      window.supabase && typeof window.supabase.createClient === "function");
  }
  if (isConfigured()) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  }

  function readLocal() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
    catch (error) { console.error("No se pudieron leer las solicitudes locales.", error); return []; }
  }
  function writeLocal(rows) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(rows)); return true; }
    catch (error) { console.error("No se pudieron guardar las solicitudes.", error); return false; }
  }
  function newId() {
    return "local-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  var api = {
    isConfigured: isConfigured,
    mode: function () { return isConfigured() ? "supabase" : "local"; },
    client: function () { return client; },
    createRequest: async function (payload) {
      var row = {
        full_name: payload.full_name.trim(),
        email: payload.email.trim().toLowerCase(),
        topic: payload.topic,
        message: payload.message.trim()
      };
      if (isConfigured()) {
        var result = await client.from("requests").insert(row).select("id").single();
        if (result.error) throw result.error;
        return { id: result.data.id, mode: "supabase" };
      }
      var rows = readLocal();
      var localRow = Object.assign({ id: newId(), status: "pendiente", created_at: new Date().toISOString() }, row);
      rows.unshift(localRow);
      if (!writeLocal(rows)) throw new Error("El navegador no permitió guardar la solicitud.");
      return { id: localRow.id, mode: "local" };
    },
    listRequests: async function () {
      if (isConfigured()) {
        var result = await client.from("requests")
          .select("id,full_name,email,topic,message,status,created_at")
          .order("created_at", { ascending: false });
        if (result.error) throw result.error;
        return result.data || [];
      }
      return readLocal();
    },
    updateRequest: async function (id, status) {
      if (isConfigured()) {
        var result = await client.from("requests").update({ status: status }).eq("id", id);
        if (result.error) throw result.error;
        return true;
      }
      var rows = readLocal();
      var item = rows.find(function (r) { return r.id === id; });
      if (!item) throw new Error("No se encontró la solicitud.");
      item.status = status;
      return writeLocal(rows);
    },
    deleteRequest: async function (id) {
      if (isConfigured()) {
        var result = await client.from("requests").delete().eq("id", id);
        if (result.error) throw result.error;
        return true;
      }
      return writeLocal(readLocal().filter(function (r) { return r.id !== id; }));
    },
    signIn: async function (email, password) {
      if (isConfigured()) {
        var result = await client.auth.signInWithPassword({ email: email, password: password });
        if (result.error) throw result.error;
        var adminResult = await client.from("admins").select("user_id").eq("user_id", result.data.user.id).maybeSingle();
        if (adminResult.error || !adminResult.data) {
          await client.auth.signOut();
          throw new Error("Esta cuenta no tiene permisos de administración.");
        }
        return { mode: "supabase", email: result.data.user.email };
      }
      if (email.trim().toLowerCase() === cfg.demoAdminEmail && password === cfg.demoAdminPassword) {
        sessionStorage.setItem(DEMO_SESSION_KEY, "1");
        return { mode: "local", email: email };
      }
      throw new Error("Credenciales incorrectas.");
    },
    hasSession: async function () {
      if (isConfigured()) {
        var result = await client.auth.getSession();
        if (result.error || !result.data.session) return false;
        var check = await client.from("admins").select("user_id").eq("user_id", result.data.session.user.id).maybeSingle();
        return Boolean(check.data);
      }
      return sessionStorage.getItem(DEMO_SESSION_KEY) === "1";
    },
    signOut: async function () {
      if (isConfigured()) {
        var result = await client.auth.signOut();
        if (result.error) throw result.error;
      }
      sessionStorage.removeItem(DEMO_SESSION_KEY);
    }
  };

  window.PAUSA_DB = api;
}());
