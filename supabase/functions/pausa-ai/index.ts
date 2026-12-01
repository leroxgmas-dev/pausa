// Supabase Edge Function: pausa-ai
// Deploy: supabase functions deploy pausa-ai
// Set secret: supabase secrets set GEMINI_API_KEY=...
// The API key stays server-side and is never sent to the browser.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const { message } = await req.json();
    if (typeof message !== "string" || message.trim().length < 1 || message.length > 1200) {
      return new Response(JSON.stringify({ error: "Mensaje inválido" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const crisis = /(suicid|quiero morir|no quiero vivir|hacerme daño|hacerme dano|quitarme la vida|matarme|autolesion|lastimarme)/i;
    if (crisis.test(message)) {
      return new Response(JSON.stringify({
        reply: "Gracias por confiarme algo tan importante. No tienes que atravesarlo a solas. Si podrías hacerte daño o no puedes mantenerte a salvo, busca ahora a una persona de confianza que pueda estar físicamente contigo y llama a emergencias (123 en Colombia). Si estás en Bogotá, también puedes llamar al 106. Este asistente no puede atender emergencias."
      }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) throw new Error("Falta configurar GEMINI_API_KEY en los secretos de Supabase.");

    const system = "Eres el asistente educativo de Respira, una plataforma colombiana de bienestar emocional. Responde en español colombiano neutro, con calidez, claridad y brevedad (máximo 120 palabras). Escucha y valida sin exagerar. Puedes sugerir ejercicios generales de autocuidado. No diagnostiques, no prescribas medicamentos, no afirmes ser psicólogo ni reemplaces profesionales. No solicites datos identificables. Si detectas peligro o autolesión, indica buscar a alguien cercano y servicios de emergencia (123 en Colombia; 106 en Bogotá). No des instrucciones de daño. No inventes teléfonos locales.";
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + apiKey, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: message.trim() }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 220 }
      })
    });
    if (!response.ok) throw new Error("El proveedor de IA no respondió correctamente.");
    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.map((p: {text?: string}) => p.text || "").join("").trim();
    if (!reply) throw new Error("La IA devolvió una respuesta vacía.");

    return new Response(JSON.stringify({ reply }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "No fue posible responder en este momento." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
