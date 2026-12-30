
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "XGN MCP Server",
        status: "running",
        version: "1.0.0"
      });
    }

    return new Response("XGN MCP Server is ready.", {
      status: 200
    });
  }
};
