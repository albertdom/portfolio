---
lead: "Un cliente Android no oficial para un foro de más de un millón de usuarios, hecho para que leer y participar desde el móvil sea rápido y cómodo."
role: "Desarrollador único: producto, código y pruebas en dispositivo."
period: "2026"
stack: ["Kotlin", "Android", "WebView", "JavaScript", "JUnit", "Robolectric", "Node + jsdom", "GitHub Actions"]
flowTitle: "Cómo está construida"
flow:
  - title: "WebView invisible"
    text: "Hace las peticiones con la sesión del propio usuario, como un navegador normal."
  - title: "Extractor"
    text: "Un script lee el HTML de cada página y lo convierte en JSON."
  - title: "Interfaz nativa"
    text: "Kotlin pinta hilos, perfiles, avisos y mensajes privados con componentes nativos."
  - title: "Configuración remota"
    text: "Los selectores viven en un fichero en GitHub: si el foro cambia, se arregla sin publicar una versión."
---

## Por qué

La web móvil del foro es lenta y no deja filtrar usuarios ni palabras. Quería una app nativa que usara la sesión del usuario y que no se rompiera cada vez que el foro cambia su HTML.

## Qué hace

- Filtra de verdad a los usuarios ignorados y las palabras clave.
- Avisa de citas, menciones y mensajes privados.
- Responder, citar, multicitar, crear y editar hilos, encuestas y buscador.
- Vídeos e imágenes de X, Instagram, TikTok y YouTube dentro del hilo.
- Modo oscuro, pestañas de subforos y emoticonos propios.

## Lo más interesante: se repara sola

Cuando el foro cambia su HTML, los selectores dejan de encontrar los elementos. ForoPlus guarda una huella de cada uno y, si un selector falla, busca el candidato más parecido (similitud de Jaccard) y genera un selector nuevo y robusto. Solo acepta la reparación si el resultado se comporta igual que antes: mejor no curar que curar mal.

No usa ningún LLM: es determinista y se puede probar. Lo vigilan un oráculo con páginas reales, un arnés de mutaciones y un canario en CI.

## Resultados

- Más de 500 usuarios y una comunidad de más de 100 testers en Telegram que reporta fallos y propone funciones.
- Unos 170 tests en verde, con CI en GitHub Actions.
- APK firmado y verificable (attestation de GitHub Actions), con licencia GPL-3.0.
- La publicación en Google Play está en pausa; la app se distribuye desde GitHub Releases.

Es la segunda versión. La primera transformaba el HTML del foro con jsoup; la reescribí como cliente nativo para que fuera más rápida y más fácil de mantener.
