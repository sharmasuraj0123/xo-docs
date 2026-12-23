import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  images: {
    // 95 is for product screenshots (see ZoomImage in the docs page); 75 stays
    // the default for everything else.
    qualities: [75, 95],
  },
  turbopack: {
    root: dirname(fileURLToPath(import.meta.url)),
  },
  async redirects() {
    return [
      {
        source: "/docs/launchpad/ai/ship-an-app",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      // The Launchpad FAQ was removed: its answers live on the topic pages
      {
        source: "/docs/launchpad/reference/faq",
        destination: "/docs/launchpad",
        permanent: true,
      },
      // Install the plugin, Connect over MCP and Connect your agent merged into
      // Use with AI agents
      {
        source: "/docs/launchpad/ai/connect",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      {
        source: "/docs/launchpad/ai/install-plugin",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      {
        source: "/docs/launchpad/ai/mcp",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      // Sample Dockerfiles was removed: agents write Dockerfiles now
      {
        source: "/docs/launchpad/deploy/sample-dockerfiles",
        destination: "/docs/launchpad/deploy/docker-image",
        permanent: true,
      },
      // Agents Hub moved under Templates
      {
        source: "/docs/launchpad/agents-hub/:path*",
        destination: "/docs/launchpad/templates/agents-hub/:path*",
        permanent: true,
      },
      {
        source: "/future-of-work/:path*",
        destination: "/research/:path*",
        permanent: true,
      },
      // The XO Cowork setup pages were replaced by the XO Cowork user guide
      ...["/docs/agents/xo-cowork", "/agents/xo-cowork"].flatMap((base) => [
        {
          source: `${base}.mdx`,
          destination: "/docs/xo-cowork.mdx",
          permanent: true,
        },
        {
          source: `${base}/setup`,
          destination: "/docs/xo-cowork/getting-started",
          permanent: true,
        },
        {
          source: `${base}/setup.mdx`,
          destination: "/docs/xo-cowork/getting-started.mdx",
          permanent: true,
        },
        {
          source: `${base}/:path*`,
          destination: "/docs/xo-cowork",
          permanent: true,
        },
      ]),
      {
        source: "/agents/:path*",
        destination: "/docs/agents/:path*",
        permanent: true,
      },
      {
        source: "/getting-started",
        destination: "/docs/cloud",
        permanent: true,
      },
      {
        source: "/docs/getting-started",
        destination: "/docs/cloud",
        permanent: true,
      },
      {
        source: "/docs/getting-started/:path*",
        destination: "/docs/cloud/:path*",
        permanent: true,
      },
      {
        source: "/docs/cloud/core-concepts",
        destination: "/docs/glossary",
        permanent: true,
      },
      {
        source: "/docs/getting-started/manage-workspace",
        destination: "/docs/cloud/manage-space",
        permanent: true,
      },
      {
        source: "/docs/cloud/manage-workspace",
        destination: "/docs/cloud/manage-space",
        permanent: true,
      },
      {
        source: "/more/create-your-alter-ego/:path*",
        destination: "/more/create-your-environments/:path*",
        permanent: true,
      },
      {
        source: "/docs/more/xo-cowork-api/:path*",
        destination: "/api-reference/:path*",
        permanent: true,
      },
      {
        source: "/more/xo-cowork-api/:path*",
        destination: "/api-reference/:path*",
        permanent: true,
      },
      {
        source: "/more/xo-mcp-server/:path*",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      {
        source: "/docs/more/xo-mcp-server/:path*",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      // Old v1 XO MCP Server pages (removed) → the Launchpad MCP docs
      {
        source: "/api-reference/xo-mcp-server/integrations/chatgpt",
        destination: "/api-reference/xo-gpt",
        permanent: true,
      },
      {
        source: "/api-reference/xo-mcp-server/:path*",
        destination: "/docs/launchpad/ai",
        permanent: true,
      },
      // Old v1 Launchpad pages (removed) → the new Launchpad docs
      ...["/templates", "/docs/more/xo-launchpad"].flatMap((base) => [
        {
          source: `${base}/quickstart`,
          destination: "/docs/launchpad/quickstart",
          permanent: true,
        },
        {
          source: `${base}/sample-docker-files/:path*`,
          destination: "/docs/launchpad/deploy/docker-image",
          permanent: true,
        },
        { source: base, destination: "/docs/launchpad", permanent: true },
        {
          source: `${base}/:path*`,
          destination: "/docs/launchpad",
          permanent: true,
        },
      ]),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
    ];
  },
};

export default withMDX(config);
