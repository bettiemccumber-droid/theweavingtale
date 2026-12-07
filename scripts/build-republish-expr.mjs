/**
 * Builds a browser Runtime.evaluate expression for DELETE + POST republish.
 * Token from PUBLISH_TOKEN env only; output not committed.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const payload = JSON.parse(
  fs.readFileSync(path.join(__dirname, "publish-skynet-payload.json"), "utf8")
);
const token = (process.env.PUBLISH_TOKEN || "").trim();
if (!token) {
  console.error("PUBLISH_TOKEN missing");
  process.exit(1);
}

const expr = `(async()=>{
const payload=${JSON.stringify(payload)};
const t=${JSON.stringify(token)};
const oldSlugs=['post-fvz18o','luxury-home-holiday-lunch-jp'];
for (const s of oldSlugs) {
  await fetch('/api/posts/'+encodeURIComponent(s),{method:'DELETE',headers:{Authorization:'Bearer '+t}});
}
const post=await fetch('/api/posts',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(payload)});
let body=null;
try { body=await post.json(); } catch { body=await post.text(); }
return {
  postStatus: post.status,
  slug: body && body.slug,
  links: (payload.bodyHtml.match(/<a /g)||[]).length,
  bodyLen: payload.bodyHtml.length,
  hasLinkClass: payload.bodyHtml.includes('link--affiliate')
};
})()`;

const out = path.join(__dirname, "..", ".republish-expr.json");
fs.writeFileSync(out, JSON.stringify({ expression: expr }));
console.log("ok", expr.length);