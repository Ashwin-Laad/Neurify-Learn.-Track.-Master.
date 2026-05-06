import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';



//expory it so i can use the db throughout the application
export const db = drizzle(process.env.DATABASE_URL);
