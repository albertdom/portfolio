---
lead: "An AI assistant inside Autodesk Inventor that helps design engineers move from 2D AutoCAD to 3D while following the company's standards. I design, build and deploy it on my own, as an AI R&D intern."
role: "Sole developer in the AI R&D department. I report to the head of IT."
period: "Since September 2026"
stack: ["C# / .NET", "Inventor API", "iLogic", "Claude API", "MCP", "WebSocket", "PostgreSQL", "Docker Compose", "Caddy", "Proxmox", "Langfuse", "JavaScript", "WiX"]
flowTitle: "How a request travels"
flow:
  - title: "Panel in Inventor"
    text: "The engineer asks a question or requests a part. A small add-in downloads the signed assistant and updates it without restarting Inventor."
  - title: "Channel"
    text: "A WebSocket that the PC always opens, so no ports need to be opened on workstations."
  - title: "Agent engine"
    text: "On a virtual machine with Docker Compose, behind Caddy. It restores the session, adds the agent's instructions and standards, and stores everything in Postgres."
  - title: "Claude"
    text: "The only way out to the internet. The API key lives on the server, never on the PCs."
  - title: "Back to the PC"
    text: "When the model needs to look at the part, the PC does it through an in-house MCP server, read-only, and sends back the result."
---

## The problem

The design office is moving from drawing in 2D AutoCAD to modelling in 3D Inventor. Every part has to follow internal standards (names, properties, folders, materials), and much of the work is repetitive: reading an old drawing and rebuilding the part in 3D. The company wanted to know whether an AI agent could take that work off people's hands without taking control away from the engineer.

## What it does

- Reads the open part or assembly: parameters, properties, mass, model tree and bill of materials.
- Reads 2D AutoCAD drawings and the assembly structure from the ERP.
- Builds laser-cut sheet metal parts and tubes from the drawing, several at once if needed, with the company's properties and standards.
- Checks a part against the standards and explains what is missing and why.
- Finds drawings and models in the document management system and opens them in Inventor.

## Decisions that matter

- **The model proposes, the person applies.** No tool available to the model writes to Inventor. Every change arrives as a proposal and is applied with a button in the panel, which issues a single-use token.
- **No generated code runs on the engineers' PCs.** The tools are closed and tested.
- **Updates without getting in the way.** The add-in is only a loader: the assistant arrives as a signed module and hot-reloads.
- **Everything is traced.** Each conversation is logged with its tools, tokens and cost, to measure return and tune the agent for each person.
- **Decisions in writing.** Every architecture decision has its record (ADR) with alternatives and consequences, and in-house logic is written test-first.

## Results

- **About 2 hours a day per engineer**, according to the company's estimate. With 4 engineers that is 40 hours a week: the equivalent of adding one more full-time person to the team.
- Version 1.0 has been in use since November 2026, with design engineers working with it in a pilot that tracks usage, cost and applied proposals.
- An .msi installer and signed releases that ship without touching the PCs.
- An experimental prototype assembled a 44-part frame in 3D from its 2D drawing in about 12 minutes. It is not in production yet: it shows where the project is heading.
