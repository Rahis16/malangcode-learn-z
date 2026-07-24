console.log("🟢 [1] Starting import diagnostics...");

import dotenv from 'dotenv';
dotenv.config();
console.log("🟢 [2] dotenv loaded.");

import { prisma } from './src/lib/prisma.js'; // adding explicit extension just in case
console.log("🟢 [3] Prisma file imported successfully.");

console.log("🟢 [4] Now attempting to import app.ts (This is the most likely deadlock)...");
import './src/app.js'; 

console.log("✅ [5] Success! All backend modules resolved without deadlocks.");