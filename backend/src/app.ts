import express from "express";
import cors from "cors";
import { supabase } from "./config/supabase";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "API ClubManager funcionando!"
    });
});

app.get("/countries", async (req, res) => {
    const { data, error } = await supabase
        .from("countries")
        .select("*");

    if (error) {
        console.error(error);

        return res.status(500).json({
            message: "Erro ao consultar países",
            details: error.message,
            code: error.code
        });
    }

    return res.status(200).json(data);
});

export default app;