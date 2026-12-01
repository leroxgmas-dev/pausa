# Plan de pruebas manuales

Registrar resultado como **Aprobado**, **Fallido** o **No aplica** y anotar evidencia/captura. No marcar como aprobado algo que no se haya probado.

## A. Publicación y navegación
- [ ] La URL pública abre sin error.
- [ ] El logotipo Respira lleva al inicio.
- [ ] Los enlaces del menú llevan a su sección.
- [ ] En móvil, el menú abre, cierra y permite navegar.
- [ ] No hay desplazamiento horizontal en pantalla móvil.

## B. Catálogo
- [ ] Se muestran los recursos.
- [ ] Los filtros Todos, Calma, Emociones, Hábitos y Conexión funcionan.
- [ ] Cada tarjeta abre su detalle correcto.
- [ ] El modal se cierra con el botón, clic fuera y tecla Escape.

## C. Ejercicio de respiración
- [ ] El botón Comenzar inicia el temporizador.
- [ ] Las fases de inhalación y exhalación cambian.
- [ ] Detener cancela el temporizador.
- [ ] Al terminar, aparece el mensaje final.

## D. Asistente
- [ ] Enviar con Enter o botón muestra el mensaje del usuario y respuesta.
- [ ] Los botones sugeridos completan el campo y envían.
- [ ] Ansiedad, tristeza, estrés y soledad sugieren una respuesta pertinente.
- [ ] Un mensaje con señales de autolesión activa el mensaje de seguridad.
- [ ] No se muestra el contenido de la conversación en el panel admin.
- [ ] Si la Edge Function no está configurada, el asistente informa el modo guiado (no IA).

## E. Formulario
- [ ] No permite enviar campos requeridos vacíos.
- [ ] Valida el formato del correo.
- [ ] Exige marcar el consentimiento.
- [ ] En modo local, confirma que el registro se guardó en el navegador.
- [ ] En modo Supabase, confirma la inserción en la tabla requests.
- [ ] Un envío desde otro navegador no aparece en modo local, pero sí con Supabase configurado.

## F. Panel administrativo
- [ ] El acceso demo funciona con las credenciales indicadas en pantalla.
- [ ] Las credenciales incorrectas muestran un error.
- [ ] El panel lista registros de demostración.
- [ ] Se puede cambiar el estado.
- [ ] Se puede eliminar una solicitud.
- [ ] CSV se descarga y contiene encabezados.
- [ ] Cerrar sesión devuelve al formulario de acceso.
- [ ] Con Supabase, un usuario que no figure en admins no puede consultar solicitudes.

## G. Seguridad y accesibilidad
- [ ] No hay claves privadas en archivos públicos.
- [ ] RLS está habilitado en las tablas.
- [ ] La clave service_role no está en el frontend.
- [ ] Los textos de botones y campos tienen etiquetas comprensibles.
- [ ] El sitio puede navegarse con teclado.
- [ ] La opción de movimiento reducido se respeta.
- [ ] El aviso deja claro que Pausa no es un servicio de urgencias ni reemplaza profesionales.

## Evidencia
Añadir capturas de escritorio y móvil, filtros del catálogo, ejercicio, chat, formulario, panel, CSV y configuración RLS. Adjuntar esta lista diligenciada a la entrega académica.
