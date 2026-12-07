const { getApp } = require('./app');

const PORT = process.env.PORT || 3001;

getApp({ serveClient: process.env.NODE_ENV === 'production' })
  .then((app) => {
    app.listen(PORT, () => {
      console.log(`API server running on port ${PORT}`);
      console.log(`GraphQL available at http://localhost:${PORT}/graphql`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
