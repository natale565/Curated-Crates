require('dotenv').config();
const path = require('path');
const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { typeDefs, resolvers } = require('./schemas');
const { connectDB } = require('./config/connections');
const { authMiddleware } = require('./utils/auth');

let appPromise = null;

/**
 * Builds the Express app with the GraphQL endpoint mounted at /graphql.
 * Cached so the Vercel function and the local server only start Apollo once.
 */
function getApp({ serveClient = false } = {}) {
  if (appPromise) return appPromise;

  appPromise = (async () => {
    const server = new ApolloServer({ typeDefs, resolvers });
    await Promise.all([server.start(), connectDB()]);

    const app = express();
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());

    const graphql = expressMiddleware(server, { context: authMiddleware });
    app.use('/graphql', graphql);
    app.use('/api/graphql', graphql);

    if (serveClient) {
      const dist = path.join(__dirname, '../client/dist');
      app.use(express.static(dist));
      app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
    }

    return app;
  })();

  return appPromise;
}

module.exports = { getApp };
