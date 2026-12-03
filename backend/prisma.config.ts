import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

// Local development keeps a single `.env` at the repository root.
config({ path: ['.env', '../.env'], quiet: true });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // `prisma generate` does not need a live database, so CI can run it without a URL.
    url: process.env.DATABASE_URL ?? '',
  },
});
