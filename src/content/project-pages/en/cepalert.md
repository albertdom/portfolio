---
lead: "An Android app that shows which areas of the Catalan Pyrenees are most likely to produce porcini (Boletus edulis), based on forest type, soil and recent weather."
role: "Sole author."
period: "2026"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "MapLibre GL", "Retrofit", "Hilt", "Python", "GitHub Actions"]
flowTitle: "From data to map"
flow:
  - title: "Zones"
    text: "Forest map and terrain model, enriched with forest type and soil pH."
  - title: "Weather"
    text: "Every day, GitHub Actions fetches rainfall and temperatures from Open-Meteo and AEMET."
  - title: "Scoring"
    text: "The app scores each zone on the phone itself, with no server."
  - title: "Map"
    text: "MapLibre draws the zones and the land-cover layers."
---

## Why

Every autumn the question is the same: where has it rained enough, and is the temperature right? The information exists, but it is scattered across forest maps, soil data and weather reports.

## How it works

- Zones come from the official Forest Map and the digital terrain model, processed in Python and enriched with SoilGrids.
- 557 zones with their forest type and soil pH.
- A daily GitHub Actions pipeline combines Open-Meteo and AEMET and publishes the data; the app caches it for 6 hours.
- Scoring runs on the phone over a bundled GeoJSON: there is no backend to maintain.

## Status

A working MVP with map, land-cover layer, zone filter, full scoring and tests for the scoring engine. Not yet published on Google Play.
