import { mkdir, copyFile } from "node:fs/promises";

await mkdir("www", { recursive: true });
await copyFile("index.html", "www/index.html");
console.log("Prepared AFRO KALODDO web assets in www/.");
