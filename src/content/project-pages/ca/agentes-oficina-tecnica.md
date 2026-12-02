---
lead: "Un assistent d'IA dins d'Autodesk Inventor que ajuda els projectistes a passar d'AutoCAD 2D a 3D seguint les normes de l'empresa. El dissenyo, el construeixo i el desplego jo sol, a les meves pràctiques de R+D en IA."
role: "Únic desenvolupador del departament de R+D en IA. Reporto al director d'informàtica."
period: "Des de setembre de 2026"
stack: ["C# / .NET", "API d'Inventor", "iLogic", "Claude API", "MCP", "WebSocket", "PostgreSQL", "Docker Compose", "Caddy", "Proxmox", "Langfuse", "JavaScript", "WiX"]
flowTitle: "Com viatja una consulta"
flow:
  - title: "Panell a l'Inventor"
    text: "El projectista pregunta o demana una peça. Un complement petit descarrega l'assistent signat i l'actualitza sense reiniciar l'Inventor."
  - title: "Canal"
    text: "Un WebSocket que sempre obre el PC, així no cal obrir ports als equips."
  - title: "Motor d'agents"
    text: "En una màquina virtual amb Docker Compose, darrere de Caddy. Recupera la sessió, hi afegeix les instruccions i les normes, i ho desa tot a Postgres."
  - title: "Claude"
    text: "L'única sortida a internet. La clau només viu al servidor, mai als PC."
  - title: "Tornada al PC"
    text: "Si el model necessita mirar la peça, ho fa el PC amb un servidor MCP propi, en només lectura, i en retorna el resultat."
---

## El problema

L'oficina tècnica està passant de dibuixar en AutoCAD 2D a modelar en Inventor 3D. Cada peça ha de complir normes internes (noms, propietats, carpetes, materials) i bona part de la feina és repetitiva: llegir un plànol antic i tornar a construir la peça en 3D. L'empresa volia saber si un agent d'IA podia treure aquesta feina sense treure el control al projectista.

## Què fa

- Llegeix la peça o el muntatge obert: paràmetres, propietats, massa, arbre i llista de materials.
- Llegeix els plànols 2D d'AutoCAD i l'estructura del conjunt a l'ERP.
- Construeix xapes làser i tubs a partir del plànol, també diverses alhora, amb les propietats i la norma de l'empresa.
- Revisa una peça contra la norma i explica què falta i per què.
- Busca plànols i models al gestor documental i els obre a l'Inventor.

## Decisions que importen

- **El model proposa, la persona aplica.** Cap eina del model escriu a l'Inventor. Cada canvi arriba com a proposta i s'aplica amb un botó del panell, que emet un val d'un sol ús.
- **Res d'executar codi generat als PC dels projectistes.** Les eines són tancades i estan provades.
- **Actualitzar sense molestar.** El complement només és un carregador: l'assistent arriba com a mòdul signat i es recarrega en calent.
- **Tot queda traçat.** Cada conversa es registra amb les seves eines, tokens i cost, per mesurar el retorn i ajustar l'agent a cada persona.
- **Les decisions, per escrit.** Cada decisió d'arquitectura té el seu registre (ADR) amb les alternatives i les conseqüències, i la lògica pròpia s'escriu amb els tests primer.

## Resultats

- **Unes 2 hores al dia per enginyer**, segons l'estimació de l'empresa. Amb 4 enginyers són 40 hores a la setmana: l'equivalent a sumar una persona més a l'equip a jornada completa.
- La versió 1.0 és en ús des de novembre de 2026, amb projectistes treballant-hi en un pilot amb mètriques d'ús, cost i propostes aplicades.
- Instal·lador .msi i versions signades que es publiquen sense tocar els PC.
- Un prototip experimental va muntar en 3D un bastidor de 44 peces a partir del seu plànol 2D en uns 12 minuts. Encara no és en producció: marca cap on va el projecte.
