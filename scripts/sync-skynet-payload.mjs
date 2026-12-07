import fs from "node:fs";
import { buildSkynetBodyHtml } from "./skynet-body-compliant.mjs";

const h = buildSkynetBodyHtml();
const path = new URL("./publish-skynet-payload.json", import.meta.url);
const payload = JSON.parse(fs.readFileSync(path, "utf8"));
payload.bodyHtml = h;
fs.writeFileSync(path, `${JSON.stringify(payload, null, 2)}\n`);
const plain = h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
console.log(
  JSON.stringify(
    {
      plainLen: plain.length,
      links: (h.match(/<a /g) || []).length,
      hasAmpUrl: h.includes("26amp%3B")
    },
    null,
    2
  )
);