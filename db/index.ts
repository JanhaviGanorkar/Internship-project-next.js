import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Client } from 'pg';

// Postgres client setup
const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

// Connect to the database
await client.connect();

// Drizzle instance
export const db = drizzle(client);
