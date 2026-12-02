---
lead: "Una app Android que indica qué zonas de los Pirineos catalanes tienen más probabilidad de dar Boletus edulis, según el bosque, el suelo y el tiempo de los últimos días."
role: "Autor único."
period: "2026"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "MapLibre GL", "Retrofit", "Hilt", "Python", "GitHub Actions"]
flowTitle: "De los datos al mapa"
flow:
  - title: "Zonas"
    text: "Mapa forestal y modelo del terreno, enriquecidos con el tipo de bosque y el pH del suelo."
  - title: "Tiempo"
    text: "Cada día, GitHub Actions baja la lluvia y las temperaturas de Open-Meteo y AEMET."
  - title: "Puntuación"
    text: "La app puntúa cada zona en el propio móvil, sin servidor."
  - title: "Mapa"
    text: "MapLibre pinta las zonas y las capas de cobertura."
---

## Por qué

Cada otoño la pregunta es la misma: ¿dónde ha llovido lo suficiente y hace la temperatura adecuada? La información existe, pero está repartida entre mapas forestales, datos de suelo y partes meteorológicos.

## Cómo funciona

- Las zonas salen del Mapa Forestal y del modelo digital del terreno, procesados en Python y enriquecidos con SoilGrids.
- 557 zonas con su tipo de bosque y el pH del suelo.
- Un pipeline diario en GitHub Actions combina Open-Meteo y AEMET y publica los datos; la app los guarda en caché durante 6 horas.
- La puntuación se calcula en el móvil sobre un GeoJSON empaquetado: no hay backend que mantener.

## Estado

MVP funcional con mapa, capa de coberturas, filtro de zonas, puntuación completa y tests del motor de puntuación. Aún no está publicada en Google Play.
