---
lead: "Un servidor MCP que da a un agente de IA herramientas para analizar tráfico web, al estilo de Burp Suite, que se usan pidiéndolas en lenguaje natural."
role: "Autor único."
period: "2026"
stack: ["Python", "MCP", "mitmproxy", "SQLite", "uv", "pytest"]
flowTitle: "Cómo funciona"
flow:
  - title: "Proxy"
    text: "mitmproxy captura el tráfico HTTP y HTTPS."
  - title: "Almacén"
    text: "Cada petición y su respuesta se guardan en SQLite."
  - title: "Herramientas MCP"
    text: "El agente lista, busca, reenvía, modifica o fuzzea peticiones."
  - title: "Exportación"
    text: "Cualquier petición sale como curl, Python o Burp."
---

## Para qué

Analizar el tráfico de una app o de una web suele significar horas en Burp Suite. Quería poder pedirle a un agente algo como «busca las peticiones de inicio de sesión y repítelas con otro usuario», y que lo hiciera.

## Las 14 herramientas

- Arrancar, parar y consultar el proxy.
- Listar, ver y buscar peticiones.
- Reenviar una petición, con cambios o sin ellos.
- Interceptación y fuzzing de parámetros.
- Análisis del tráfico y exportación a curl, Python o Burp.

## Uso real

Lo uso como herramienta propia: con él capturé el tráfico real del foro para diseñar ForoPlus. Está pensado para analizar aplicaciones propias o con autorización.

## Calidad

README, tests con pytest y una prueba de humo, empaquetado con uv.
