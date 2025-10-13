import mongoose from 'mongoose';

/**
 * Singleton connection handler for Mongoose in Next.js App Router.
 * Ensures we reuse the connection between hot reloads/routes.
 */

const MONGODB_URI = process.env.MONGODB_URI;

type MongooseGlobal = typeof global & {
  mongooseConn?: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

const globalForMongoose = global as MongooseGlobal;

const cached: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } =
  globalForMongoose.mongooseConn || { conn: null, promise: null };
// Ensure global reference is set
globalForMongoose.mongooseConn = cached;

export async function connectToDatabase() {
  const uri = MONGODB_URI || process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set. Add it to your environment variables.');
  }
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        // Keep connection stable in serverless/Vercel
        bufferCommands: false,
        autoIndex: true,
        maxPoolSize: 10,
      })
      .then((mongooseInstance) => mongooseInstance);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
