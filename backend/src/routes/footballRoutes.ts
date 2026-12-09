import { Router } from "express";
import { footballRequest } from "../services/footballService";

const router = Router();

// Testar conexão com a API
router.get("/status", async (req, res) => {
    try {
        const data = await footballRequest("/status");

        return res.json({
            subscription: data.subscription,
            requests: data.requests
        });
    } catch (error) {
        return res.status(500).json({
            message: "Erro ao conectar com API-Football",
            details: (error as Error).message
        });
    }
});

// Consultar campeonatos brasileiros
router.get("/leagues", async (req, res) => {
    try {
        const data = await footballRequest(
            "/leagues?country=Brazil"
        );

        return res.json(data);
    } catch (error) {
        return res.status(500).json({
            message: "Erro ao consultar campeonatos",
            details: (error as Error).message
        });
    }
});

// Consultar clubes brasileiros
router.get("/teams", async (req, res) => {
    try {
        const data = await footballRequest(
            "/teams?country=Brazil"
        );

        return res.json(data);
    } catch (error) {
        return res.status(500).json({
            message: "Erro ao consultar clubes",
            details: (error as Error).message
        });
    }
});

// Consultar elenco de um clube
router.get("/players/:teamId", async (req, res) => {
    try {
        const { teamId } = req.params;

        if (!/^\d+$/.test(teamId)) {
            return res.status(400).json({
                message: "ID do clube inválido"
            });
        }

        const data = await footballRequest(
            `/players/squads?team=${teamId}`
        );

        return res.json(data);
    } catch (error) {
        return res.status(500).json({
            message: "Erro ao consultar jogadores",
            details: (error as Error).message
        });
    }
});

// Consultar clubes por campeonato e temporada
router.get("/teams/:leagueId/:season", async (req, res) => {
    try {
        const { leagueId, season } = req.params;

        if (!/^\d+$/.test(leagueId) || !/^\d{4}$/.test(season)) {
            return res.status(400).json({
                message: "Campeonato ou temporada inválida"
            });
        }

        const data = await footballRequest(
            `/teams?league=${leagueId}&season=${season}`
        );

        return res.json(data);

    } catch (error) {
        return res.status(500).json({
            message: "Erro ao consultar clubes",
            details: (error as Error).message
        });
    }
});

export default router;