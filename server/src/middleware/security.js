const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');
const logger = require('./logger');
const csrf = require('csurf');
const cookieParser = require('cookie-parser');
// Comment out express-limit for now
// const expressLimit = require('express-limit');

// Rate limiting configuration
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
    res.status(429).json({
      error: 'Too many requests, please try again later.'
    });
  }
});

// More aggressive rate limiting for auth-related endpoints
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // limit each IP to 10 login/auth requests per hour
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn(`Auth rate limit exceeded for IP: ${req.ip}`);
    res.status(429).json({
      error: 'Too many authentication attempts, please try again later.'
    });
  }
});

// Configure CORS options
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://bluenotary.us', /\.bluenotary\.us$/] 
    : ['http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'CSRF-Token'],
  credentials: true,
  maxAge: 86400 // 24 hours
};

// CSRF protection configuration
const csrfProtection = csrf({
  cookie: {
    key: '_csrf',
    path: '/',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  }
});

// Security middleware setup
const setupSecurity = (app) => {
  // Use Helmet for setting security headers
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"]
      }
    },
    xssFilter: true,
    noSniff: true,
    referrerPolicy: { policy: 'same-origin' }
  }));

  // Use CORS
  app.use(cors(corsOptions));

  // Parse cookies for CSRF
  app.use(cookieParser());

  // Comment out the request body size limiter for now since it's causing issues
  // app.use(expressLimit({
  //   max: '100mb',
  //   statusCode: 413,
  //   message: 'Request entity too large'
  // }));

  // Apply rate limiting to all API routes
  app.use('/api/', apiLimiter);
  
  // Apply stricter rate limiting to auth endpoints if you add them
  app.use(['/api/auth/login', '/api/auth/register'], authLimiter);

  // Prevent clickjacking
  app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'DENY');
    next();
  });

  // Add CSRF protection for state-changing operations
  // This is applied selectively on routes that need it to allow API usage
  
  logger.info('Security middleware configured');
  
  // Return the CSRF middleware for use on specific routes
  return {
    csrfProtection
  };
};

module.exports = {
  setupSecurity
};