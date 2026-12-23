# Architecture Diagram

This diagram shows two separate Cloudflare flows in this project:

1. **Public Web App & API (Pages/Workers Static Site → Cloudflare Worker):** The browser loads `site/index.html`, and clicking **"יש בזה אגוזים?"** sends a `GET` request to the Cloudflare Worker (`inbal-l09-chef.inbalehre1.workers.dev/?dish=<id>`), which returns JSON containing `message_he`.
2. **Local Machine Exposure (Separate Cloudflare Tunnel):** Requests to the tunnel URL are routed through Cloudflare Edge over an outbound tunnel established by `cloudflared` directly to the local server hosting `local/hello.html`.

```mermaid
flowchart LR
    subgraph Client["User / Client"]
        Browser["Browser (Desktop / Mobile)"]
    end

    subgraph StaticFlow["Static Site & API Flow (Cloudflare)"]
        Pages["Cloudflare Pages / Workers Static Site (site/index.html)"]
        Worker["Cloudflare Worker (inbal-l09-chef.inbalehre1.workers.dev)"]
        Dishes[("Menu Data (DISHES 1, 2, 3)")]
    end

    subgraph TunnelFlow["Separate Cloudflare Tunnel Flow"]
        TunnelURL["Cloudflare Edge (Public Tunnel URL)"]
        LocalServer["Local Machine (local/hello.html via local HTTP server)"]
        Cloudflared["cloudflared Tunnel Agent (outbound encrypted connection)"]
    end

    Browser -->|"1. Load page"| Pages
    Pages -->|"HTML / CSS / JS"| Browser
    Browser -->|"2. Click 'יש בזה אגוזים?' - GET /?dish={id}"| Worker
    Worker -->|"Lookup dish"| Dishes
    Dishes -->|"containsNuts + message_he"| Worker
    Worker -->|"3. JSON response (CORS enabled)"| Browser

    Browser -.->|"Separate request (tunnel URL)"| TunnelURL
    Cloudflared -->|"Maintains outbound tunnel"| TunnelURL
    TunnelURL -.->|"Forwards HTTP request"| Cloudflared
    Cloudflared -->|"Proxies to localhost"| LocalServer
    LocalServer -.->|"Returns hello.html"| Cloudflared
```
