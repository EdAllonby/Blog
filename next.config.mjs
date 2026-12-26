import createMDX from "@next/mdx";

const rehypePrettyCodeOptions = {
  defaultLang: {
    block: "plaintext",
    inline: "plaintext",
  },
  keepBackground: false,
  theme: {
    dark: "github-dark-dimmed",
    light: "github-light",
  },
};

const withMDX = createMDX({
  options: {
    // Use string plugin names with serializable options for Turbopack compatibility.
    rehypePlugins: [["rehype-pretty-code", rehypePrettyCodeOptions]],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  reactCompiler: true,
  reactStrictMode: true,
  // Help and privacy page for the Flip-a-Potamus iPhone game. The App Store links to it.
  rewrites: async () => [
    {
      source: "/flip-a-potamus",
      destination: "/flip-a-potamus/index.html",
    },
  ],
};

export default withMDX(nextConfig);
