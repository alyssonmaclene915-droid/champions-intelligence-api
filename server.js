
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Rota principal
app.get("/", (req, res) => {
  res.json({
    project: "CHAMPIONS INTELLIGENCE",
    message: "API funcionando!",
    status: "online"
  });
});

// Verificar saúde da API
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    project: "CHAMPIONS INTELLIGENCE"
  });
});

// Dados da Champions League
app.get("/api/v1/data", (req, res) => {
  res.json({
    success: true,
    competition: "UEFA Champions League",
    message: "API online. Aguardando configuração da API-Football.",
    data: null
  });
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`CHAMPIONS INTELLIGENCE API rodando na porta ${PORT}`);
});
