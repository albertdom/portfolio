---
lead: "Una app Android que indica quines zones dels Pirineus catalans tenen més probabilitat de donar Boletus edulis, segons el bosc, el sòl i el temps dels darrers dies."
role: "Autor únic."
period: "2026"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "MapLibre GL", "Retrofit", "Hilt", "Python", "GitHub Actions"]
flowTitle: "De les dades al mapa"
flow:
  - title: "Zones"
    text: "Mapa forestal i model del terreny, enriquits amb el tipus de bosc i el pH del sòl."
  - title: "Temps"
    text: "Cada dia, GitHub Actions baixa la pluja i les temperatures d'Open-Meteo i AEMET."
  - title: "Puntuació"
    text: "L'app puntua cada zona al mateix mòbil, sense servidor."
  - title: "Mapa"
    text: "MapLibre pinta les zones i les capes de cobertura."
---

## Per què

Cada tardor la pregunta és la mateixa: on ha plogut prou i hi fa la temperatura adequada? La informació existeix, però està repartida entre mapes forestals, dades de sòl i informes meteorològics.

## Com funciona

- Les zones surten del Mapa Forestal i del model digital del terreny, processats en Python i enriquits amb SoilGrids.
- 557 zones amb el seu tipus de bosc i el pH del sòl.
- Un pipeline diari a GitHub Actions combina Open-Meteo i AEMET i publica les dades; l'app les desa a la memòria cau durant 6 hores.
- La puntuació es calcula al mòbil sobre un GeoJSON empaquetat: no hi ha cap backend per mantenir.

## Estat

MVP funcional amb mapa, capa de cobertures, filtre de zones, puntuació completa i tests del motor de puntuació. Encara no està publicada a Google Play.
