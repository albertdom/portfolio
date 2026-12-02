---
lead: "An MCP server that gives an AI agent Burp Suite–style tools for analysing web traffic, used by asking for them in natural language."
role: "Sole author."
period: "2026"
stack: ["Python", "MCP", "mitmproxy", "SQLite", "uv", "pytest"]
flowTitle: "How it works"
flow:
  - title: "Proxy"
    text: "mitmproxy captures HTTP and HTTPS traffic."
  - title: "Store"
    text: "Every request and its response are stored in SQLite."
  - title: "MCP tools"
    text: "The agent lists, searches, replays, modifies or fuzzes requests."
  - title: "Export"
    text: "Any request can be exported as curl, Python or Burp."
---

## What for

Analysing the traffic of an app or a website usually means hours in Burp Suite. I wanted to be able to ask an agent something like "find the login requests and replay them as another user", and have it do it.

## The 14 tools

- Start, stop and check the proxy.
- List, view and search requests.
- Replay a request, with or without changes.
- Interception and parameter fuzzing.
- Traffic analysis and export to curl, Python or Burp.

## Real use

I use it as my own tool: I captured the forum's real traffic with it to design ForoPlus. It is meant for analysing your own applications or ones you are authorised to test.

## Quality

README, pytest tests and a smoke test, packaged with uv.
