```javascript
export default {
  async fetch(request) {
    const url = new URL(request.url);
    
    if (url.pathname === "/" || url.pathname === "/config") {
      const config = {
        v: "2",
        ps: "MyVPN",
        add: url.hostname,
        port: "443",
        id: crypto.randomUUID(),
        aid: "0",
        net: "ws",
        type: "none",
        host: url.hostname,
        path: "/",
        tls: "tls"
      };
      return new Response(JSON.stringify(config, null, 2), {
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
    
    return new Response("VPN Active", { status: 200 });
  }
}
```
