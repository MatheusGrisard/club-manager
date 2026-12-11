import express from "express";
import cors from "cors";
import { supabase } from "./config/supabase";
import footballRoutes from "./routes/footballRoutes";
import clubRoutes from "./routes/clubRoutes";
import competitionRoutes from "./routes/competitionRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// Rota principal
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API ClubManager funcionando!"
    });
});

// Consultar países no Supabase
app.get("/countries", async (req, res) => {
    const { data, error } = await supabase
        .from("countries")
        .select("*");

    if (error) {
        console.error(error);

        return res.status(500).json({
            message: "Erro ao consultar países",
            details: error.message
        });
    }

    return res.status(200).json(data);
});

// Rotas da API-Football
app.use("/football", footballRoutes);

// Rotas do Clubes
app.use("/clubs", clubRoutes);

// Rotas das Competições
app.use("/competitions", competitionRoutes);

export default app;