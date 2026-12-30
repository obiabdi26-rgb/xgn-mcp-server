
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

function createMcpServer() {
  const server = new McpServer({
    name: "xgn-mcp-server",
    version: "0.1.0"
  });

  server.tool(
    "xgn_status",
    "Check the status of the XGN creative system.",
    {},
    async () => ({
      content: [
        {
          type: "text",
          text: "XGN MCP Server is operational."
        }
      ]
    })
  );

  server.tool(
    "list_xgn_capabilities",
    "List the core capabilities of XGN.",
    {},
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify({
            core: "XGN Creative Intelligence System",
            branches: [
              "XGNS - Stickman Story Director",
              "XGNR - Roblox Story Director"
            ],
            engines: [
              "xGS - Stickman Production Engine",
              "xGR - Roblox Production Engine"
            ]
          })
        }
      ]
    })
  );

  return server;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "XGN MCP Server",
        status: "running",
        version: "0.1.0",
        endpoint: "/mcp"
      });
    }

    if (url.pathname !== "/mcp") {
      return new Response("Not Found", {
        status: 404
      });
    }

    if (request.method !== "POST" &&
        request.method !== "GET" &&
        request.method !== "DELETE") {
      return new Response("Method Not Allowed", {
        status: 405
      });
    }

    const server = createMcpServer();

    const transport =
      new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined
      });

    await server.connect(transport);

    return transport.handleRequest(request);
  }
};
