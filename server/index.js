
import express from 'express';
import mongoose from 'mongoose';
import session from 'express-session';
import passport from 'passport';
import MongoStore from 'connect-mongo';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/user.js';
import './config/passport.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';

if (!process.env.MONGO_URI || !process.env.SESSION_SECRET) {
  throw new Error('MONGO_URI and SESSION_SECRET must be configured.');
}

// Required when running behind Render's proxy in production.
if (isProduction) {
  app.set('trust proxy', 1);
}

// Allow local React and the deployed Vercel frontend.
const allowedOrigins = new Set([
  'http://localhost:3000',
  CLIENT_URL,
]);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json());

// Store login sessions in MongoDB instead of temporary memory.
app.use(session({
  name: 'leetcode.sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'sessions',
    ttl: 14 * 24 * 60 * 60,
  }),
  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: 14 * 24 * 60 * 60 * 1000,
  },
}));

app.use(passport.initialize());
app.use(passport.session());

// Health-check endpoint.
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Existing user routes.
app.use('/api/user', userRoutes);

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connected');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
  }
};

startServer();
