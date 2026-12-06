
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const FOOTBALL_API_URL = "https://v3.football.api-sports.io";

// Rota principal
app.get("/", (req, res) => {
  res.json({
    project: "CHAMPIONS INTELLIGENCE",
    message: "API funcionando!",
    status: "online"
  });
});

// Verificar saude da API
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    project: "CHAMPIONS INTELLIGENCE"
  });
});

// Dados gerais da Champions League
app.get("/api/v1/data", (req, res) => {
  res.json({
    success: true,
    competition: "UEFA Champions League",
    message: "API online. Integracao com API-Football em andamento.",
    data: null
  });
});

// Consultar competicoes na API-Football
app.get("/api/v1/competitions", async (req, res) => {
  try {
    const apiKey = process.env.API_FOOTBALL_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "API_FOOTBALL_KEY nao configurada no servidor."
      });
    }

    const season = Number(req.query.season) || 2026;

    if (!Number.isInteger(season) || season < 1900 || season > 2100) {
      return res.status(400).json({
        success: false,
        message: "Temporada invalida."
      });
    }

    const response = await axios.get(
      `${FOOTBALL_API_URL}/leagues`,
      {
        params: {
          name: "UEFA Champions League",
          season: season
        },
        headers: {
          "x-apisports-key": apiKey
        },
        timeout: 15000
      }
    );

    if (response.data.errors &&
        Object.keys(response.data.errors).length > 0) {
      return res.status(502).json({
        success: false,
        message: "A API-Football retornou um erro.",
        errors: response.data.errors
      });
    }

    res.json({
      success: true,
      competition: "UEFA Champions League",
      season: season,
      results: response.data.results,
      data: response.data.response
    });

  } catch (error) {
    console.error(
      "Erro na consulta da API-Football:",
      error.response?.status || error.message
    );

    res.status(502).json({
      success: false,
      message: "Nao foi possivel consultar a API-Football.",
      apiStatus: error.response?.status || null
    });
  }
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `CHAMPIONS INTELLIGENCE API rodando na porta ${PORT}`
  );
});
