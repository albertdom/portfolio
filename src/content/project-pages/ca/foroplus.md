---
lead: "Un client Android no oficial per a un fòrum de més d'un milió d'usuaris, fet perquè llegir i participar des del mòbil sigui ràpid i còmode."
role: "Desenvolupador únic: producte, codi i proves en dispositiu."
period: "2026"
stack: ["Kotlin", "Android", "WebView", "JavaScript", "JUnit", "Robolectric", "Node + jsdom", "GitHub Actions"]
flowTitle: "Com està construïda"
flow:
  - title: "WebView invisible"
    text: "Fa les peticions amb la sessió del mateix usuari, com un navegador normal."
  - title: "Extractor"
    text: "Un script llegeix l'HTML de cada pàgina i el converteix en JSON."
  - title: "Interfície nativa"
    text: "Kotlin pinta fils, perfils, avisos i missatges privats amb components natius."
  - title: "Configuració remota"
    text: "Els selectors viuen en un fitxer a GitHub: si el fòrum canvia, s'arregla sense publicar cap versió."
---

## Per què

La web mòbil del fòrum és lenta i no deixa filtrar usuaris ni paraules. Volia una app nativa que fes servir la sessió de l'usuari i que no es trenqués cada cop que el fòrum canvia l'HTML.

## Què fa

- Filtra de debò els usuaris ignorats i les paraules clau.
- Avisa de cites, mencions i missatges privats.
- Respondre, citar, multicitar, crear i editar fils, enquestes i cercador.
- Vídeos i imatges de X, Instagram, TikTok i YouTube dins del fil.
- Mode fosc, pestanyes de subfòrums i emoticones pròpies.

## El més interessant: es repara sola

Quan el fòrum canvia l'HTML, els selectors deixen de trobar els elements. ForoPlus en desa una empremta de cadascun i, si un selector falla, busca el candidat més semblant (similitud de Jaccard) i en genera un de nou i robust. Només accepta la reparació si el resultat es comporta igual que abans: millor no curar que curar malament.

No fa servir cap LLM: és determinista i es pot provar. El vigilen un oracle amb pàgines reals, un arnès de mutacions i un canari a CI.

## Resultats

- Més de 500 usuaris i una comunitat de més de 100 testers a Telegram que reporta errors i proposa funcions.
- Uns 170 tests en verd, amb CI a GitHub Actions.
- APK signat i verificable (attestation de GitHub Actions), amb llicència GPL-3.0.
- La publicació a Google Play està en pausa; l'app es distribueix des de GitHub Releases.

És la segona versió. La primera transformava l'HTML del fòrum amb jsoup; la vaig reescriure com a client natiu perquè fos més ràpida i més fàcil de mantenir.
