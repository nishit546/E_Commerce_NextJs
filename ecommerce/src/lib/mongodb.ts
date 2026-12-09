import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Connects to MongoDB using a cached global connection to avoid
 * opening multiple connections across hot reloads and server requests.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  const rawUri = process.env.MONGODB_URI;
  if (!rawUri) {
    throw new Error(
      "Missing MONGODB_URI environment variable. Please set it in .env.local."
    );
  }

  // Normalize accidental double slash before the database name (e.g. host//ecommerce -> host/ecommerce)
  const mongoUri = rawUri.replace(/(mongodb(?:\+srv)?:\/\/[^/]+)\/\//, "$1/");

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        bufferCommands: false,
      })
      .then((mongooseInstance) => mongooseInstance);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
