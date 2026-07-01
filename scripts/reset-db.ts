import fs from "node:fs";
import { env } from "@/src/framework/config/env";

const databasePath = env.DATABASE_URL.replace(/^file:/, "");

if (fs.existsSync(databasePath)) {
  fs.rmSync(databasePath);
  console.log(`Removed ${databasePath}.`);
} else {
  console.log(`${databasePath} does not exist.`);
}
