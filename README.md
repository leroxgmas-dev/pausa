# Respira 🌿

**Respira** es una plataforma educativa de bienestar y orientación emocional. Reúne recursos de autocuidado, un asistente conversacional y un formulario de contacto. No es un servicio clínico, no diagnostica y no sustituye la atención de profesionales.

## Demo publicada
https://leroxgmas-dev.github.io/pausa/

## Funcionalidades
- Landing page adaptable a escritorio y móvil.
- Catálogo interactivo con filtros y detalle de 9 herramientas.
- Ejercicio guiado de respiración con inicio, temporizador y detención.
- Asistente con respuestas guiadas; integración opcional con IA generativa a través de una función segura en servidor.
- Formulario con validación y consentimiento.
- Modo local de demostración con almacenamiento del navegador.
- Backend opcional con Supabase Database, Auth y políticas RLS.
- Panel de gestión, estados de solicitudes y exportación CSV.
- Documentación de instalación, arquitectura y pruebas.

## Estructura del repositorio
\`\`\`
.
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── img/favicon.svg
│   └── js/
│       ├── config.js
│       ├── supabase-client.js
│       ├── resources.js
│       ├── chat.js
│       ├── contact.js
│       ├── admin.js
│       └── main.js
├── database/schema.sql
├── docs/
│   ├── arquitectura.md
│   └── pruebas.md
└── supabase/functions/pausa-ai/index.ts
\`\`\`

## Ejecutar localmente
Desde la carpeta del proyecto:
\`\`\`bash
python -m http.server 8000
\`\`\`
Abre http://localhost:8000. También puedes abrir \`index.html\` directamente, aunque un servidor local evita algunas restricciones del navegador.

## Modo demostración (predeterminado)
No se incluyen credenciales externas en el repositorio.
- El formulario guarda solicitudes en \`localStorage\`, dentro del navegador actual. No se comparten con otros dispositivos.
- Acceso de demostración: \`admin@respira.demo\` / \`Respira2026\`. Es público, no es seguro y solo sirve para probar la interfaz con datos ficticios. No lo uses para datos reales.
- El asistente utiliza respuestas guiadas por reglas. No es IA generativa hasta conectar la Edge Function.

## Activar backend con Supabase
1. Crea un proyecto en Supabase.
2. Abre SQL Editor y ejecuta \`database/schema.sql\`.
3. En Authentication, crea un usuario para la persona administradora.
4. Ejecuta el INSERT comentado al final del SQL, sustituyendo el correo por el autorizado.
5. En \`assets/js/config.js\`, completa \`supabaseUrl\` y \`supabaseAnonKey\` con los valores públicos del proyecto.
6. Mantén RLS habilitado. La clave anon/publishable puede estar en frontend solo porque las políticas limitan las operaciones. **Nunca** uses la clave \`service_role\` en el navegador.
7. Añade CAPTCHA/rate limiting y publica una política de privacidad antes de recibir datos reales.

## Activar IA con Gemini y Supabase Edge Functions
1. Instala y configura Supabase CLI; vincula este repositorio al proyecto.
2. Define la clave como secreto de servidor: \`supabase secrets set GEMINI_API_KEY=TU_CLAVE\`.
3. Despliega: \`supabase functions deploy pausa-ai\`.
4. Al configurar Supabase en \`assets/js/config.js\`, el frontend llama automáticamente a \`/functions/v1/pausa-ai\`.
5. La clave de Gemini permanece en el servidor; nunca la copies a \`config.js\`.

## Privacidad, seguridad y alcance
- No se guardan conversaciones del chat ni se muestran en el panel administrativo.
- El formulario recoge nombre, correo, tema y mensaje. Limita la información a lo necesario y publica política de tratamiento de datos antes de su uso real.
- Solo usuarios incluidos en \`public.admins\` pueden consultar, actualizar o eliminar solicitudes en Supabase.
- El modo demo es local y no es un control de acceso seguro.
- El asistente puede equivocarse; no diagnostica, no prescribe y no atiende emergencias.
- En Colombia, el 123 atiende emergencias. La Línea 106 ofrece orientación en salud mental; consulta la disponibilidad territorial vigente.

## Verificación manual antes de presentar
Consulta la lista completa en [docs/pruebas.md](docs/pruebas.md). Prueba escritorio y móvil, filtros, recursos, respiración, chat, formulario, panel y exportación CSV. Si conectas Supabase, verifica que un usuario no administrador no pueda leer las solicitudes.

## Tecnologías
HTML5 · CSS3 · JavaScript ES6 · Git/GitHub · GitHub Pages · Supabase (opcional: Database, Auth y Edge Functions) · Gemini API (opcional).
