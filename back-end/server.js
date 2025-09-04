const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require('cors');
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors())

const db = new sqlite3.Database("./agenda.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("conectado ao db");
  }
});

db.run(`CREATE TABLE IF NOT EXISTS contatos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    numero TEXT,
    endereco TEXT,
    observacoes TEXT
    )`);



app.post("/contatos", (req, res) => {
  const { nome, numero, endereco, observacoes } = req.body;
  const sql =
    "INSERT INTO contatos (nome, numero, endereco, observacoes) VALUES (?,?,?,?)";
  const params = [nome, numero, endereco, observacoes];

  db.run(sql, params, function (err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: "Contato criado com sucesso!",
      id: this.lastID,
    });
  });
});

app.get("/contatos", (req, res) => {
  const sql = "SELECT * FROM contatos";
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: "success",
      data: rows,
    });
  });
});

app.put("/contatos/:id", (req, res) => {
  const { nome, numero, endereco, observacoes } = req.body;
  const id = req.params.id;

  const sql =
    "UPDATE CONTATOS SET nome = ?, numero = ?, endereco = ?, observacoes = ? WHERE id = ?";
  const params = [nome, numero, endereco, observacoes, id];

  db.run(sql, params, function (err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: `Contato com id ${id} atualizado com sucesso!`,
      changes: this.changes, // Informa quantas linhas foram afetadas
    });
  });
});

app.delete("/contatos/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM contatos WHERE id = ?";
  const params = [id];

  db.run(sql, params, function (err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: `Contato com id ${id} deletado com sucesso!`,
      changes: this.changes,
    });
  });
});

app.listen(port, () => {
  console.log(`Its running in port ${port}`);
});
