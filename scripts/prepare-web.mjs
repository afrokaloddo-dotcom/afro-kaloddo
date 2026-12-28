import { mkdir, copyFile } from "node:fs/promises";

await mkdir("www", { recursive: true });
await copyFile("index.html", "www/index.html");
await copyFile('IMG-20261229-WA0008.jpg', 'www/IMG-20261229-WA0008.jpg');
console.log("Prepared AFRO KALODDO web assets in www/.");
