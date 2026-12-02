---
lead: "Una app móvil que convierte un reel de cocina de Instagram o TikTok en una receta con ingredientes, cantidades y pasos."
role: "Proyecto a dos. Llevo el producto y la metodología, y administro la organización en GitHub."
period: "Desde octubre de 2026"
stack: ["Python", "FastAPI", "yt-dlp", "React Native", "Expo", "Expo Router", "OpenAPI", "TypeScript", "JWT"]
flowTitle: "Del reel a la receta"
flow:
  - title: "Enlace"
    text: "El usuario comparte el reel con la app."
  - title: "Captación"
    text: "Un worker descarga el vídeo y su texto."
  - title: "Extracción"
    text: "Un modelo saca los ingredientes, las cantidades y los pasos."
  - title: "Receta"
    text: "La app la muestra lista para cocinar y la guarda."
---

## La idea

Muchas recetas ya no están en blogs, sino en vídeos de 30 segundos. Guardarlas es fácil; cocinarlas no, porque hay que pausar el vídeo una y otra vez para apuntar cantidades.

## Cómo está planteado

- Un monorepo con la API, el worker y el pipeline en Python (FastAPI), y la app en React Native con Expo.
- Un contrato OpenAPI es la fuente de verdad: de él salen los tipos TypeScript de la app, así el backend y la app no se desincronizan.
- Una metodología escrita para trabajar con agentes de IA y CI desde el primer pull request.

## Estado

Fase temprana. Está montado el esqueleto de la API, el worker y el pipeline sobre el contrato, y la app ya funciona con Expo. Falta conectar el modelo de extracción real y probar la captación con vídeos de verdad.
