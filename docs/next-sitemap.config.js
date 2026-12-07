/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.NEXT_PUBLIC_DOCS_URL || "https://docs.potterdb.com",
  generateRobotsTxt: true,
  exclude: ["/_not-found", "/*/_not-found"],
  transform: async (_, path) => ({
    loc: path,
    changefreq: "daily",
    priority: 0.7,
    lastmod: new Date().toISOString(),
  }),
};

module.exports = config;
