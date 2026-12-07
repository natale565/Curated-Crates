const { GraphQLError } = require('graphql');
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'dev-only-secret-change-me';
const expiration = '2h';

if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
  console.warn('JWT_SECRET is not set. Using an insecure development secret.');
}

const AuthenticationError = new GraphQLError('Could not authenticate user.', {
  extensions: { code: 'UNAUTHENTICATED' },
});

/** Reads a Bearer token from the request and attaches the decoded user to req.user. */
function authMiddleware({ req }) {
  let token = req.body?.token || req.query?.token || req.headers.authorization;

  if (req.headers.authorization) {
    token = token.split(' ').pop().trim();
  }

  if (!token) return req;

  try {
    const { data } = jwt.verify(token, secret, { maxAge: expiration });
    req.user = data;
  } catch {
    // An expired or invalid token is treated as a signed-out request.
  }

  return req;
}

function signToken({ email, name, _id }) {
  return jwt.sign({ data: { email, name, _id } }, secret, { expiresIn: expiration });
}

module.exports = { AuthenticationError, authMiddleware, signToken };
