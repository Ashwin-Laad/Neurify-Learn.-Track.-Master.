import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({

  schema: './config/*',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
