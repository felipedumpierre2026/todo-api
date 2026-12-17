process.env.DB_PATH = ":memory:"; // banco temporário, não mexe nos seus dados

const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

let server, base;

test.before(
  () =>
    new Promise((resolve) => {
      server = app.listen(0, () => {
        base = `http://localhost:${server.address().port}/api/tarefas`;
        resolve();
      });
    })
);

test.after(() => {
  server.closeAllConnections();
  server.close();
});

const json = { "Content-Type": "application/json" };

test("cria e lista uma tarefa", async () => {
  const res = await fetch(base, {
    method: "POST",
    headers: json,
    body: JSON.stringify({ titulo: "Estudar API" }),
  });
  assert.strictEqual(res.status, 201);

  const lista = await (await fetch(base)).json();
  assert.strictEqual(lista.length, 1);
  assert.strictEqual(lista[0].titulo, "Estudar API");
});

test("rejeita título vazio", async () => {
  const res = await fetch(base, {
    method: "POST",
    headers: json,
    body: JSON.stringify({ titulo: "   " }),
  });
  assert.strictEqual(res.status, 400);
});

test("retorna 404 ao excluir tarefa inexistente", async () => {
  const res = await fetch(`${base}/9999`, { method: "DELETE" });
  assert.strictEqual(res.status, 404);
});