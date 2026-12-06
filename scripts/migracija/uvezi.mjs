// Uvoz u bazu. Pokretanje iz korena projekta:
//   node --env-file=.env scripts/migracija/uvezi.mjs          (proba, ništa ne upisuje)
//   node --env-file=.env scripts/migracija/uvezi.mjs --upisi  (upis)
// Dokument koji već postoji (isti _id) se preskače, pa ne gazi tvoje izmene.
// Sa --zameni se postojeći dokumenti prepisuju podacima iz JSON fajlova.
import fs from "fs";
import mongoose from "mongoose";
import Product from "../../src/models/product.model.js";
import Category from "../../src/models/category.model.js";
import Redirect from "../../src/models/redirect.model.js";

const write = process.argv.includes("--upisi");
const replace = process.argv.includes("--zameni");
const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
if (!uri) throw new Error("Nema MONGO_URI u okruženju (pokreni sa --env-file=.env)");

const load = (f) => mongoose.mongo.BSON.EJSON.parse(fs.readFileSync(new URL(`./podaci/${f}`, import.meta.url), "utf8"));
await mongoose.connect(uri);
console.log(`Baza: ${mongoose.connection.name}${write ? "" : "  (proba - ništa se ne upisuje)"}`);

let failed = 0;
for (const [Model, file] of [[Category, "categories.json"], [Product, "products.json"], [Redirect, "redirects.json"]]) {
  let added = 0, changed = 0, skipped = 0;
  for (const raw of load(file)) {
    try {
      await new Model(raw).validate();
      const exists = await Model.exists({ _id: raw._id });
      if (exists && !replace) { skipped++; continue; }
      // raw driver call: keeps the original createdAt/updatedAt
      if (write) await Model.collection.replaceOne({ _id: raw._id }, new Model(raw).toObject({ depopulate: true, minimize: false }), { upsert: true });
      exists ? changed++ : added++;
    } catch (error) {
      failed++;
      console.error(`  GREŠKA ${file}: ${raw.name || raw.sourcePath}: ${error.message}`);
    }
  }
  console.log(`${file}: novo ${added}, zamenjeno ${changed}, preskočeno ${skipped}`);
}
await mongoose.disconnect();
process.exit(failed ? 1 : 0);
