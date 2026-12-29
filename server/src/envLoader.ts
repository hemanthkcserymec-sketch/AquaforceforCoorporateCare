import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';

// Load Corporatecare local env files before GIG_Workers backend libs evaluate process.env
const envLocalPath = path.resolve(process.cwd(), '.env.local');
const envPath = path.resolve(process.cwd(), '.env');

if (fs.existsSync(envLocalPath)) {
  dotenv.config({ path: envLocalPath });
}
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}
