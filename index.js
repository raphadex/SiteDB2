// server.js
import express from "express";
import mysql from "mysql2";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve arquivos da pasta public

// ===== Conexão com MySQL =====
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "271172", // coloque sua senha aqui
  database: "site_db",   // nome do banco que você criou
});

db.connect((err) => {
  if (err) {
    console.error("❌ Erro ao conectar ao banco:", err.message);
  } else {
    console.log("✅ Banco conectado com sucesso!");
  }
});

// ===== Rotas =====
// Rota de teste
app.get("/teste", (req, res) => {
  res.send("Servidor funcionando! 🚀");
});

// Salvar dados do formulário
app.post("/api/salvar", (req, res) => {
  const { nome, celular, descricao } = req.body;

  const sql = "INSERT INTO usuarios (nome, celular, descricao) VALUES (?, ?, ?)";
  db.query(sql, [nome, celular, descricao], (err, result) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, id: result.insertId });
  });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
