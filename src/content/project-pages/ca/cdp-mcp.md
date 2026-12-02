---
lead: "Un servidor MCP que dona a un agent d'IA eines per analitzar trànsit web, a l'estil de Burp Suite, que es fan servir demanant-les en llenguatge natural."
role: "Autor únic."
period: "2026"
stack: ["Python", "MCP", "mitmproxy", "SQLite", "uv", "pytest"]
flowTitle: "Com funciona"
flow:
  - title: "Proxy"
    text: "mitmproxy captura el trànsit HTTP i HTTPS."
  - title: "Magatzem"
    text: "Cada petició i la seva resposta es desen a SQLite."
  - title: "Eines MCP"
    text: "L'agent llista, busca, reenvia, modifica o fa fuzzing de peticions."
  - title: "Exportació"
    text: "Qualsevol petició surt com a curl, Python o Burp."
---

## Per a què

Analitzar el trànsit d'una app o d'una web sol voler dir hores a Burp Suite. Volia poder demanar a un agent una cosa com «busca les peticions d'inici de sessió i repeteix-les amb un altre usuari», i que ho fes.

## Les 14 eines

- Engegar, aturar i consultar el proxy.
- Llistar, veure i buscar peticions.
- Reenviar una petició, amb canvis o sense.
- Intercepció i fuzzing de paràmetres.
- Anàlisi del trànsit i exportació a curl, Python o Burp.

## Ús real

El faig servir com a eina pròpia: amb ell vaig capturar el trànsit real del fòrum per dissenyar ForoPlus. Està pensat per analitzar aplicacions pròpies o amb autorització.

## Qualitat

README, tests amb pytest i una prova de fum, empaquetat amb uv.
