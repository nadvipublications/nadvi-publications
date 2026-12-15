import test from "node:test";import assert from "node:assert/strict";import fs from "node:fs";
test("storefront contains core commerce and multilingual surfaces",()=>{const html=fs.readFileSync("app/storefront.tsx","utf8");for(const text of ["Nadvi Publications","مکتبہ ندوی","Enquire on WhatsApp","Quran app free to download","Digital download"]){assert.ok(html.includes(text),`missing ${text}`)}});
test("private master assets are constrained in schema",()=>{const sql=fs.readFileSync("db/schema.sql","utf8");assert.match(sql,/kind <> 'MASTER' OR is_public = false/);assert.match(sql,/event_id text UNIQUE/)});

test("production storefront excludes simulated commerce and sample inventory",()=>{const source=fs.readFileSync("app/storefront.tsx","utf8"); for(const text of ["Demo Reader","reader@example.com","Demo payment verified","NP-1048","The Quiet Minaret","NOW PREVIEWING","$4,820"]) assert.ok(!source.includes(text),text);});
