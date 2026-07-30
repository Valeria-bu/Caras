const test = require("node:test");
const assert = require("node:assert/strict");
const { validateSubscriptionForm } = require("../script.js");

test("detecta errores cuando el nombre o el correo son inválidos", () => {
  const result = validateSubscriptionForm({ name: "", email: "correo" });

  assert.equal(result.isValid, false);
  assert.match(result.errors.name, /nombre/i);
  assert.match(result.errors.email, /válido/i);
});

test("acepta un nombre y un correo correctos", () => {
  const result = validateSubscriptionForm({ name: "María", email: "maria@email.com" });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.match(result.successMessage, /exitosa/i);
});
