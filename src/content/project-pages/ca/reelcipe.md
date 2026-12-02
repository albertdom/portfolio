---
lead: "Una app mòbil que converteix un reel de cuina d'Instagram o TikTok en una recepta amb ingredients, quantitats i passos."
role: "Projecte entre dos. Porto el producte i la metodologia, i administro l'organització a GitHub."
period: "Des d'octubre de 2026"
stack: ["Python", "FastAPI", "yt-dlp", "React Native", "Expo", "Expo Router", "OpenAPI", "TypeScript", "JWT"]
flowTitle: "Del reel a la recepta"
flow:
  - title: "Enllaç"
    text: "L'usuari comparteix el reel amb l'app."
  - title: "Captació"
    text: "Un worker descarrega el vídeo i el seu text."
  - title: "Extracció"
    text: "Un model en treu els ingredients, les quantitats i els passos."
  - title: "Recepta"
    text: "L'app la mostra a punt per cuinar i la desa."
---

## La idea

Moltes receptes ja no són en blogs, sinó en vídeos de 30 segons. Desar-les és fàcil; cuinar-les no, perquè cal aturar el vídeo una vegada i una altra per apuntar les quantitats.

## Com està plantejat

- Un monorepo amb l'API, el worker i el pipeline en Python (FastAPI), i l'app en React Native amb Expo.
- Un contracte OpenAPI és la font de veritat: d'ell surten els tipus TypeScript de l'app, així el backend i l'app no es desincronitzen.
- Una metodologia escrita per treballar amb agents d'IA i CI des del primer pull request.

## Estat

Fase inicial. Està muntat l'esquelet de l'API, el worker i el pipeline sobre el contracte, i l'app ja funciona amb Expo. Falta connectar el model d'extracció real i provar la captació amb vídeos de debò.
