const { Router } = require("express");
const db = require("../db");

const router = Router();
const paraJson = (t) => ({ ...t, concluida: Boolean(t.concluida) });

// Listar
router.get("/", (req, res) => {
  const linhas = db
    .prepare("SELECT id, titulo, concluida FROM tarefas ORDER BY id")
    .all();
  res.json(linhas.map(paraJson));
});

// Criar
router.post("/", (req, res) => {
  const titulo =
    typeof req.body.titulo === "string" ? req.body.titulo.trim() : "";
  if (!titulo || titulo.length > 200) {
    return res
      .status(400)
      .json({ erro: "O título é obrigatório (máximo 200 caracteres)" });
  }
  const { lastInsertRowid } = db
    .prepare("INSERT INTO tarefas (titulo) VALUES (?)")
    .run(titulo);
  res.status(201).json({ id: Number(lastInsertRowid), titulo, concluida: false });
});

// Atualizar
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const atual = db.prepare("SELECT * FROM tarefas WHERE id = ?").get(id);
  if (!atual) return res.status(404).json({ erro: "Tarefa não encontrada" });

  const titulo =
    req.body.titulo !== undefined ? String(req.body.titulo).trim() : atual.titulo;
  if (!titulo) return res.status(400).json({ erro: "Título inválido" });

  const concluida =
    req.body.concluida !== undefined ? (req.body.concluida ? 1 : 0) : atual.concluida;

  db.prepare("UPDATE tarefas SET titulo = ?, concluida = ? WHERE id = ?").run(
    titulo,
    concluida,
    id
  );
  res.json(paraJson({ id, titulo, concluida }));
});

// Excluir
router.delete("/:id", (req, res) => {
  const { changes } = db
    .prepare("DELETE FROM tarefas WHERE id = ?")
    .run(Number(req.params.id));
  if (!changes) return res.status(404).json({ erro: "Tarefa não encontrada" });
  res.status(204).send();
});

module.exports = router;