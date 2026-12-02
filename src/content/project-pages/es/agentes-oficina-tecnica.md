---
lead: "Un asistente de IA dentro de Autodesk Inventor que ayuda a los proyectistas a pasar de AutoCAD 2D a 3D siguiendo las normas de la empresa. Lo diseño, lo construyo y lo despliego yo solo, en mis prácticas de I+D en IA."
role: "Único desarrollador del departamento de I+D en IA. Reporto al director de informática."
period: "Desde septiembre de 2026"
stack: ["C# / .NET", "API de Inventor", "iLogic", "Claude API", "MCP", "WebSocket", "PostgreSQL", "Docker Compose", "Caddy", "Proxmox", "Langfuse", "JavaScript", "WiX"]
flowTitle: "Cómo viaja una consulta"
flow:
  - title: "Panel en Inventor"
    text: "El proyectista pregunta o pide una pieza. Un complemento pequeño descarga el asistente firmado y lo actualiza sin reiniciar Inventor."
  - title: "Canal"
    text: "Un WebSocket que siempre abre el PC, así no hay que abrir puertos en los equipos."
  - title: "Motor de agentes"
    text: "En una máquina virtual con Docker Compose, detrás de Caddy. Recupera la sesión, añade las instrucciones y las normas, y lo guarda todo en Postgres."
  - title: "Claude"
    text: "La única salida a internet. La clave solo vive en el servidor, nunca en los PC."
  - title: "Vuelta al PC"
    text: "Si el modelo necesita mirar la pieza, el PC lo hace con un servidor MCP propio, en solo lectura, y devuelve el resultado."
---

## El problema

La oficina técnica está pasando de dibujar en AutoCAD 2D a modelar en Inventor 3D. Cada pieza tiene que cumplir normas internas (nombres, propiedades, carpetas, materiales) y buena parte del trabajo es repetitivo: leer un plano antiguo y volver a construir la pieza en 3D. La empresa quería saber si un agente de IA podía quitar ese trabajo sin quitarle el control al proyectista.

## Qué hace

- Lee la pieza o el ensamblaje abierto: parámetros, propiedades, masa, árbol y lista de materiales.
- Lee los planos 2D de AutoCAD y la estructura del conjunto en el ERP.
- Construye chapas láser y tubos a partir del plano, también varias a la vez, con las propiedades y la norma de la empresa.
- Revisa una pieza contra la norma y explica qué falta y por qué.
- Busca planos y modelos en el gestor documental y los abre en Inventor.

## Decisiones que importan

- **El modelo propone, la persona aplica.** Ninguna herramienta del modelo escribe en Inventor. Cada cambio llega como propuesta y se aplica con un botón del panel, que emite un vale de un solo uso.
- **Nada de ejecutar código generado en los PC de los proyectistas.** Las herramientas son cerradas y están probadas.
- **Actualizar sin molestar.** El complemento solo es un cargador: el asistente llega como módulo firmado y se recarga en caliente.
- **Todo queda trazado.** Cada conversación se registra con sus herramientas, tokens y coste, para medir el retorno y ajustar el agente a cada persona.
- **Las decisiones, por escrito.** Cada decisión de arquitectura tiene su registro (ADR) con las alternativas y sus consecuencias, y la lógica propia se escribe con los tests primero.

## Resultados

- **Unas 2 horas al día por ingeniero**, según la estimación de la empresa. Con 4 ingenieros son 40 horas a la semana: el equivalente a sumar una persona más al equipo a jornada completa.
- La versión 1.0 está en uso desde noviembre de 2026, con proyectistas trabajando con ella en un piloto con métricas de uso, coste y propuestas aplicadas.
- Instalador .msi y versiones firmadas que se publican sin tocar los PC.
- Un prototipo experimental montó en 3D un bastidor de 44 piezas a partir de su plano 2D en unos 12 minutos. Aún no está en producción: marca hacia dónde va el proyecto.
