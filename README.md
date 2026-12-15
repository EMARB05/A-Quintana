# Pizzería A Quintana — Web App (Angular + Firebase)

Aplicación web móvil-first para **Pizzería A Quintana** (Rúa da Canteira, 19, Ordes, A Coruña), desarrollada como proyecto de portafolio con Angular (Standalone Components, Signals, Reactive Forms y Router) y persistencia/autenticación en la nube mediante Firebase.

## Características principales

- **Inicio (`/`):** portada con identidad de marca, animación escalonada, mascota, acceso rápido a WhatsApp, reserva de mesa y menú hamburguesa con acceso discreto al panel del dueño.
- **La Carta (`/carta`):** catálogo de 19 pizzas (con precios *Individual* y *Familiar*), bebidas, filtros por categoría/subcategoría, búsqueda, control de cantidades, ocultación automática de productos pausados y barra flotante de pedido.
- **Ubicación (`/ubicacion`):** información del local en Ordes y flujos de contacto.
- **Pedidos y reservas por WhatsApp:** generación de mensajes estructurados desde carrito y modal de reservas con validación reactiva.
- **Panel de administración protegido (`/admin` y `/admin/login`):**
  - Autenticación con **Firebase Auth** (correo y contraseña).
  - Protección de rutas con guard funcional (`CanActivateFn`).
  - Edición de precios y disponibilidad (*Disponible / Pausada*) por pestañas (*Pizzas* / *Bebidas*).
  - Borrador local con **Deshacer**, **Guardar** y sincronización en tiempo real vía **Firestore** (`onSnapshot`).

## Stack técnico

- **Frontend:** Angular (Standalone Components, Signals, Reactive Forms, Router)
- **Backend / BaaS:** Firebase Authentication & Cloud Firestore
- **Estilos:** CSS modular con variables de tema y diseño responsive enfocado en móvil

## Estructura del proyecto (resumen)

- `src/app/firebase.config.ts` — Inicialización de Firebase (`auth` y `db`).
- `src/app/models/producto.model.ts` — Modelo de productos, precios y disponibilidad.
- `src/app/services/menu.service.ts` — Estado reactivo del menú y sincronización con Firestore.
- `src/app/guards/auth.guard.ts` — Guardia de ruta basada en sesión de Firebase Auth.
- `src/app/pages/admin-login/` — Acceso del administrador.
- `src/app/pages/admin-panel/` — Panel de edición de precios y disponibilidad.
- `src/app/pages/home/`, `carta/`, `ubicacion/` — Vistas públicas.

## Puesta en marcha en local

1. Instalar dependencias:
   ```bash
   npm install