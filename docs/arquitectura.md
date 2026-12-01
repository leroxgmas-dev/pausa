# Arquitectura de Respira

## 1. Vista general
Respira está construida como una aplicación web estática publicada en GitHub Pages. La capa de presentación usa HTML5, CSS3 y JavaScript modular sin un framework de frontend.

## 2. Componentes
- \`index.html\`: estructura semántica y secciones de la aplicación.
- \`assets/css/styles.css\`: identidad visual, diseño adaptable y estados accesibles.
- \`assets/js/main.js\`: navegación, modal, filtros y ejercicio de respiración.
- \`assets/js/resources.js\`: catálogo de recursos, datos y visualización.
- \`assets/js/chat.js\`: interfaz conversacional, detección de señales de crisis y modo de respuesta guiada.
- \`assets/js/contact.js\`: validación y envío del formulario.
- \`assets/js/admin.js\`: autenticación, listado, cambio de estado y exportación.
- \`assets/js/supabase-client.js\`: abstracción de persistencia, autenticación y modo local.
- \`assets/js/config.js\`: configuración pública de los servicios.
- \`database/schema.sql\`: tablas y políticas de seguridad de Supabase.
- \`supabase/functions/respira-ai/index.ts\`: función de servidor que consulta Gemini sin exponer la API key.

## 3. Flujo del formulario
1. El usuario completa el formulario y acepta el aviso de uso de datos.
2. JavaScript valida los campos requeridos.
3. En modo demo, el registro se guarda en localStorage del navegador actual.
4. Con Supabase configurado, el registro se inserta en la tabla \`requests\`.
5. La política RLS permite crear solicitudes, pero solo miembros autorizados en \`admins\` pueden leer, actualizar o borrar.

## 4. Flujo administrativo
1. El usuario inicia sesión.
2. Supabase Auth valida correo y contraseña cuando el backend está configurado.
3. La aplicación comprueba que el ID del usuario esté en \`public.admins\`.
4. Las políticas RLS limitan el acceso a solicitudes a esos usuarios.
5. El panel permite cambiar estado, eliminar y exportar solicitudes a CSV.

El modo local solo sirve para demostración. Las credenciales de demo son públicas y no constituyen autenticación segura.

## 5. Flujo del asistente
- Modo guiado: reglas locales detectan temas frecuentes y ofrecen preguntas de acompañamiento o recursos.
- Modo IA: el navegador envía el mensaje a una Supabase Edge Function. La función aplica instrucciones de seguridad y consulta Gemini usando una clave almacenada como secreto de servidor.
- El chat no guarda historial ni solicitudes de contacto.
- La detección de frases de crisis muestra instrucciones para buscar ayuda humana y líneas de emergencia. No sustituye una evaluación profesional.

## 6. Publicación
GitHub Pages sirve el frontend estático. Las funciones de servidor y base de datos, si se activan, se alojan en Supabase. No se ejecuta backend propio dentro de GitHub Pages.

## 7. Diagrama simplificado
\`\`\`mermaid
flowchart TD
  U[Persona visitante] --> W[Frontend Pausa en GitHub Pages]
  W --> R[Catálogo y ejercicios]
  W --> C[Asistente]
  W --> F[Formulario]
  C -->|Modo guiado| L[Reglas JavaScript]
  C -->|IA activada| E[Supabase Edge Function]
  E --> G[Gemini API]
  F -->|Demo| S[localStorage del navegador]
  F -->|Backend activado| D[(Supabase requests)]
  A[Administración] --> AU[Supabase Auth]
  AU --> P[RLS y tabla admins]
  P --> D
\`\`\`
