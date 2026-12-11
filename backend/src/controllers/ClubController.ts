import { Request, Response } from "express";
import { supabase } from "../config/supabase";

export class ClubController {

    static async getAll(req: Request, res: Response) {
        const { data, error } = await supabase
            .from("clubs")
            .select("*")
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
            .from("clubs")
            .select("*")
            .eq("id", id)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                error: "Clube não encontrado."
            });
        }

        return res.json(data);
    }
}   