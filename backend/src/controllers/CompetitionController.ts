import { Request, Response } from "express";
import { supabase } from "../config/supabase";

export class CompetitionController {

    static async getAll(req: Request, res: Response) {
        const { data, error } = await supabase
            .from("competitions")
            .select("*, countries(*)")
            .order("name", { ascending: true });

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        return res.json(data);
    }

    static async getById(req: Request, res: Response) {
        const { id } = req.params;

        if (!/^\d+$/.test(String(id))) {
            return res.status(400).json({
                error: "ID inválido."
            });
        }

        const { data, error } = await supabase
            .from("competitions")
            .select("*, countries(*)")
            .eq("id", id)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                error: "Campeonato não encontrado."
            });
        }

        return res.json(data);
    }

    static async getClubs(req: Request, res: Response) {
        const { id, season } = req.params;

        if (
            !/^\d+$/.test(String(id)) ||
            !/^\d{4}$/.test(String(season))
        ) {
            return res.status(400).json({
                error: "Campeonato ou temporada inválida."
            });
        }

        const { data: competition, error: competitionError } =
            await supabase
                .from("competitions")
                .select("id, name")
                .eq("id", id)
                .maybeSingle();

        if (competitionError) {
            return res.status(500).json({
                error: competitionError.message
            });
        }

        if (!competition) {
            return res.status(404).json({
                error: "Campeonato não encontrado."
            });
        }

        const { data, error } = await supabase
            .from("club_competitions")
            .select("clubs(*)")
            .eq("competition_id", id)
            .eq("season", Number(season));

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        const clubs = data.map((item) => item.clubs);

        return res.json({
            competition: competition.name,
            season: Number(season),
            total: clubs.length,
            clubs: clubs
        });
    }
}