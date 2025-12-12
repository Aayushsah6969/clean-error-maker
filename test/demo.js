// test/demo.js
import { join } from "path";
const { httpError } = require(join("..", "index"));

try {
  throw httpError(400, "Invalid input", { field: "email" });
} catch (err) {
  // Collect all own property names (includes stack & message)
  const out = {};
  Object.getOwnPropertyNames(err).forEach((k) => {
    out[k] = err[k];
  });

  // Print a clean JSON representation
  console.log("=== Serialized error ===");
  console.log(JSON.stringify(out, null, 2));
}
