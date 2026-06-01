# Vision AI — Sitio Web

Sistema de asistencia visual con inteligencia artificial para personas con discapacidad visual.
Patente registrada. El Salvador.

---

## 📁 Estructura del proyecto

```
visionai/
├── index.html          ← Página principal
├── README.md           ← Este archivo
│
├── css/
│   ├── variables.css   ← Variables CSS + sistema de temas (claro/oscuro)
│   ├── base.css        ← Reset, tipografía base, animaciones
│   ├── layout.css      ← Nav, Hero, Stats, Footer, Responsive
│   └── components.css  ← How it works, Gallery, Patent, Creators, Social
│
├── js/
│   ├── theme.js        ← Toggle modo claro/oscuro (sin flash)
│   └── main.js         ← Scroll reveal, nav, smooth scroll
│
└── assets/
    ├── logo.png         ← Logo Vision AI
    ├── bbox1.png        ← Imagen bounding boxes exterior
    ├── people.png       ← Imagen detección de personas
    ├── thermal.png      ← Imagen análisis térmico
    ├── face.png         ← Imagen mapeo facial
    ├── diego.jpg        ← (PENDIENTE) Foto de Diego
    ├── marlene.jpg      ← (PENDIENTE) Foto de Marlene
    └── demo.mp4         ← (PENDIENTE) Video del sistema en bucle
```

---

## 🎨 Modo oscuro / claro

El sitio detecta automáticamente la preferencia del sistema operativo.
El usuario puede cambiar el tema con el **botón de luna/sol** en la barra de navegación.
La preferencia se guarda en `localStorage`.

---

## 📸 Agregar fotos de los creadores

En `index.html`, busca los comentarios:
```html
<!-- FOTO DIEGO — cuando la tengas: -->
<!-- FOTO MARLENE — cuando la tengas: -->
```
Reemplaza el bloque `<div class="creator-photo-ph">` con:
```html
<img src="assets/diego.jpg" alt="Diego René Espinoza Díaz">
```

---

## 🎥 Agregar el video

En `index.html`, busca:
```html
<!-- PARA AGREGAR TU VIDEO: -->
```
Descomenta y ajusta la ruta:
```html
<video autoplay muted loop playsinline>
  <source src="assets/demo.mp4" type="video/mp4">
</video>
```

---

## 🚀 Publicar en Vercel

1. Ve a **vercel.com** y crea una cuenta
2. Arrastra la carpeta `visionai/` al panel de Vercel
3. ¡Listo! Tendrás una URL en segundos

Para conectar tu dominio de Squarespace después:
- En Vercel → Settings → Domains → agrega tu dominio
- En Squarespace → DNS → apunta los registros que Vercel te dé

---

*Desarrollado por Diego René Espinoza Díaz & Marlene Lissete Cortéz González*
