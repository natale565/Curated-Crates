// Vercel serverless function: serves the GraphQL API at /api/graphql
// (vercel.json also rewrites /graphql here so the client can keep using /graphql).
const { getApp } = require('../server/app');

module.exports = async (req, res) => {
  const app = await getApp();
  return app(req, res);
};
