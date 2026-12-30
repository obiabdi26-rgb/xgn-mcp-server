import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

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
    "List the initial capabilities of the XGN system.",
    {},
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify([
            "Story development",
            "Script development",
            "Project management",
            "Creative production"
          ])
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
      return new Response("Not Found", { status: 404 });
    }

    const server = createMcpServer();

    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined
    });

    await server.connect(transport);

    return transport.handleRequest(request);
  }
};
