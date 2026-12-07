
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const PITCHAPI_BASE_URL = "https://api.pitchapi.dev/v1";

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

// Dados gerais - integracao em desenvolvimento
app.get("/api/v1/data", (req, res) => {
  res.json({
    success: true,
    competition: "UEFA Champions League",
    message: "Integracao com PitchAPI em andamento.",
    data: null
  });
});

// Consultar catalogo de competicoes na PitchAPI
app.get("/api/v1/competitions", async (req, res) => {
  try {
    const apiKey = process.env.PITCHAPI_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "PITCHAPI_KEY nao configurada no servidor."
      });
    }

    const response = await axios.get(
      `${PITCHAPI_BASE_URL}/leagues`,
      {
        headers: {
          "X-API-KEY": apiKey
        },
        timeout: 15000
      }
    );

    return res.json({
      success: true,
      source: "PitchAPI",
      data: response.data.data
    });

  } catch (error) {
    const apiStatus = error.response?.status || null;

    console.error(
      "Erro na consulta da PitchAPI:",
      apiStatus || error.message
    );

    return res.status(502).json({
      success: false,
      message: "Nao foi possivel consultar a PitchAPI.",
      apiStatus: apiStatus,
      apiError: error.response?.data?.error?.code || null
    });
  }
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `CHAMPIONS INTELLIGENCE API rodando na porta ${PORT}`
  );
});
