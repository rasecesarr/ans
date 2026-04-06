# Guía de Implementación: Sistema CMS de Pacific Flow

Este documento detalla la arquitectura y los pasos necesarios para replicar el sistema de gestión de contenido (CMS) dinámico, seguro y con editor de texto enriquecido ("Modo Word") en otros proyectos.

## 1. Arquitectura del Sistema

El CMS se basa en un patrón de **Proveedor de Contexto (Context Provider)** que centraliza el estado del contenido y la autenticación. Se divide en tres capas:

1.  **Capa de Datos**: Un archivo JSON (`cms-content.json`) que actúa como base de datos inicial.
2.  **Capa de Estado**: `CMSContext.tsx` que gestiona el contenido, la edición y la seguridad.
3.  **Capa de UI**: Componentes `Editable` y `AdminSidebar` para la interacción directa.

---

## 2. Archivos e Infraestructura Necesaria

### A. El Motor: `CMSContext.tsx`
Es el corazón del sistema. Debe gestionar:
- **Contenido**: Carga inicial desde JSON y guardado en `localStorage`.
- **Autenticación**: Estado `isAuthenticated` persistido en `sessionStorage`.
- **Modo Edición**: Estado `isAdminMode` para activar/desactivar las herramientas de edición.
- **Métodos**: `updateContent(path, value)`, `login(pass)`, `logout()`.

### B. El Componente `Editable.tsx`
Un "Wrapper" que envuelve cualquier texto o imagen.
- Detecta si el usuario es Admin.
- Al hacer clic, envía su `id` al Contexto para ser editado en la barra lateral.
- Renderiza HTML de forma segura (`dangerouslySetInnerHTML`) si detecta etiquetas.

### C. Editor de Texto Enriquecido (`RichTextEditor.tsx`)
Un componente basado en `contentEditable` con una barra de herramientas personalizada:
- Comandos: `bold`, `italic`, `underline`, `insertUnorderedList`, `justifyCenter`, etc.
- Sincroniza los cambios de HTML con el estado del CMS en tiempo real.

---

## 3. Seguridad y Backend (Firebase)

Para que el sistema sea profesional, la autenticación debe validarse en el servidor:

1.  **Login API**: Un endpoint (Express o Firebase Cloud Function) que reciba la contraseña y la compare con una variable de entorno (`ADMIN_PASSWORD`).
2.  **Protección de UI**: La barra lateral y los iconos de edición **nunca** deben renderizarse si `isAuthenticated` es falso.
3.  **Persistence**: 
    - `localStorage`: Guarda los cambios del contenido para que persistan tras cerrar el navegador.
    - `sessionStorage`: Guarda el login para que sea temporal por sesión de seguridad.

---

## 4. El "Modo Word" (UX)

Uno de los mayores valores de este sistema es la flexibilidad entre texto plano y enriquecido:
- Implementa un **toggle** (`isRichMode`) en la barra lateral.
- Usa lógica de **Auto-detección**: Si un campo contiene etiquetas como `<b>` o es de tipo `description`, activa el Modo Word por defecto.

---

## 5. Pasos para Replicar en un Nuevo Proyecto

1.  **Instalar Dependencias**: `lucide-react`, `framer-motion`, `sonner` (para notificaciones).
2.  **Copiar el Contexto**: Lleva `CMSContext.tsx` y adaptalo a la estructura JSON de tu nuevo proyecto.
3.  **Crear la Ruta `/admin/login`**: Implementa la página de acceso con validación hacia tu API.
4.  **Envolver tu App**: En `App.tsx`, rodea el `Router` con el `CMSProvider` y añade el `AdminSidebar` condicionalmente.
5.  **Añadir Disparadores**:
    - Un link sutil en el Footer hacia `/admin/login`.
    - Un botón flotante en `App.tsx` que aparezca solo cuando estés logueado para reabrir el editor.
6.  **Configurar el Despliegue**: Usa `firebase.json` con `rewrites` para que las rutas de `/api` apunten a tus Cloud Functions.

---

## 6. Variables de Entorno Recomendadas

- `ADMIN_PASSWORD`: La contraseña maestra.
- `NODE_ENV`: Para diferenciar entre mocks locales y validación real en nube.

> [!TIP]
> **Optimización**: Siempre realiza un `pnpm build` antes de desplegar para asegurar que los assets estáticos se sirvan desde la carpeta de Hosting (`dist/public`) y no desde el servidor dinámico.

---
*Diseñado por Pacific Flow para ANS Panama. Este sistema permite una gestión de contenido visual y segura sin necesidad de una base de datos compleja.*
