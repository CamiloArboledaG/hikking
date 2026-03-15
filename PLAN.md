# Hikking - Plan del Proyecto

## Concepto

Plataforma web tipo "portafolio de senderismo" donde cada usuario tiene un perfil público con sus rutas y aventuras de montaña. Compartible mediante enlace.

---

## Stack Tecnológico

| Capa           | Tecnología                          | Por qué                                                  |
| -------------- | ----------------------------------- | -------------------------------------------------------- |
| Framework      | **Next.js 15 (App Router)**         | SSR para perfiles públicos (SEO + link sharing), API routes, optimización de imágenes |
| Lenguaje       | **TypeScript**                      | Tipado seguro en todo el proyecto                        |
| Estilos        | **Tailwind CSS**                    | Desarrollo rápido, diseño responsive                     |
| Base de datos  | **PostgreSQL (Supabase)**           | Gratis para empezar, Auth + Storage + DB en uno           |
| Auth           | **Supabase Auth**                   | Login con email/Google, integrado con la DB               |
| Almacenamiento | **Supabase Storage**                | Para fotos de rutas y avatares                           |
| ORM            | **Prisma**                          | Tipado fuerte, migraciones, queries simples              |
| Deploy         | **Vercel**                          | Deploy automático, ideal para Next.js                    |

---

## Funcionalidades

### Fase 1 - MVP

- [ ] **Auth**: Registro e inicio de sesión (email + Google)
- [ ] **Perfil público**: Cada usuario tiene su perfil en `/u/[username]`
  - Foto de perfil, nombre, bio
  - Stats: número de rutas, elevación total acumulada, km totales
- [ ] **Publicar hike**: Crear una entrada con:
  - Nombre de la montaña / ruta
  - Fecha del hike
  - Fotos (hasta 5)
  - Texto / historia
  - Elevación y distancia (manual)
  - Dificultad (fácil, moderada, difícil)
  - Ubicación (país, región)
- [ ] **Feed del perfil**: Galería visual tipo grid/tarjetas con todas las rutas del usuario
- [ ] **Detalle del hike**: Vista individual de cada ruta con fotos, texto y datos
- [ ] **Compartir**: Perfiles y rutas accesibles por URL pública (sin necesidad de login para ver)
- [ ] **Responsive**: Funciona bien en móvil y desktop

### Fase 2 - Mejoras

- [ ] **Mapa interactivo**: Mapa en el perfil con pins de todos los lugares visitados
- [ ] **Editar/eliminar hikes**
- [ ] **Likes / favoritos** en rutas de otros usuarios
- [ ] **Explorar**: Página para descubrir rutas y perfiles de otros senderistas
- [ ] **Búsqueda**: Buscar por montaña, región o usuario
- [ ] **Estadísticas detalladas**: Gráficos de actividad por mes/año

### Fase 3 - Social

- [ ] **Seguir usuarios**
- [ ] **Feed social**: Ver actividad de personas que sigues
- [ ] **Comentarios** en rutas
- [ ] **Badges/logros**: Por número de rutas, elevación acumulada, etc.

---

## Modelo de Datos (Fase 1)

```
User
├── id
├── email
├── username (único, para la URL del perfil)
├── name
├── bio
├── avatar_url
├── created_at

Hike
├── id
├── user_id (FK → User)
├── title (nombre de la montaña/ruta)
├── description (texto/historia)
├── date (fecha del hike)
├── elevation (metros)
├── distance (km)
├── difficulty (easy | moderate | hard)
├── location_country
├── location_region
├── created_at

HikeImage
├── id
├── hike_id (FK → Hike)
├── url
├── order
```

---

## Estructura del Proyecto

```
hikking/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Login, registro
│   │   ├── (main)/           # Layout principal (con navbar)
│   │   │   ├── dashboard/    # Panel del usuario logueado
│   │   │   └── new-hike/     # Formulario para publicar ruta
│   │   ├── u/[username]/     # Perfil público
│   │   │   └── [hikeId]/     # Detalle de una ruta
│   │   ├── layout.tsx
│   │   └── page.tsx          # Landing page
│   ├── components/
│   ├── lib/
│   │   ├── db.ts             # Cliente Prisma
│   │   ├── supabase.ts       # Cliente Supabase
│   │   └── utils.ts
│   └── types/
├── prisma/
│   └── schema.prisma
├── public/
├── PLAN.md
└── package.json
```

---

## Próximos Pasos

1. Inicializar proyecto Next.js con TypeScript y Tailwind
2. Configurar Supabase (proyecto + auth + storage)
3. Configurar Prisma con el esquema de datos
4. Implementar auth (registro/login)
5. Crear la página de perfil público
6. Implementar el formulario de publicar hike
7. Feed/galería del perfil
8. Vista detalle del hike
