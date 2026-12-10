import { supabaseAdmin } from "../config/supabaseAdmin";
import { footballRequest } from "./footballService";

export async function importCompetitions() {
    const { data: country, error: countryError } =
        await supabaseAdmin
            .from("countries")
            .select("id")
            .eq("code", "BR")
            .single();

    if (countryError) {
        throw new Error(countryError.message);
    }

    if (!country) {
        throw new Error("Brasil não encontrado no banco.");
    }

    const leagues = await footballRequest(
        "/leagues?country=Brazil"
    );

    const competitions = leagues
        .filter((item: any) =>
            [71, 72].includes(item.league.id)
        )
        .map((item: any) => ({
            api_id: item.league.id,
            country_id: country.id,
            name: item.league.name,
            type: item.league.type,
            logo: item.league.logo
        }));

    if (competitions.length !== 2) {
        throw new Error("Campeonatos esperados não encontrados.");
    }

    const { data, error } = await supabaseAdmin
        .from("competitions")
        .upsert(competitions, {
            onConflict: "api_id"
        })
        .select();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

export async function importClubs(
    leagueId: number,
    season: number
) {
    const { data: competition, error: competitionError } =
        await supabaseAdmin
            .from("competitions")
            .select("id, country_id, name")
            .eq("api_id", leagueId)
            .single();

    if (competitionError || !competition) {
        throw new Error(
            competitionError?.message ||
            "Campeonato não encontrado."
        );
    }

    const teams = await footballRequest(
        `/teams?league=${leagueId}&season=${season}`
    );

    if (!Array.isArray(teams) || teams.length === 0) {
        throw new Error("Nenhum clube encontrado.");
    }

    const clubs = teams.map((item: any) => ({
        api_id: item.team.id,
        country_id: competition.country_id,
        name: item.team.name,
        code: item.team.code,
        founded: item.team.founded,
        logo: item.team.logo,
        stadium: item.venue?.name ?? null,
        stadium_capacity: item.venue?.capacity ?? null
    }));

    const { data: savedClubs, error: clubsError } =
        await supabaseAdmin
            .from("clubs")
            .upsert(clubs, {
                onConflict: "api_id"
            })
            .select("id, name");

    if (clubsError || !savedClubs) {
        throw new Error(
            clubsError?.message ||
            "Erro ao cadastrar clubes."
        );
    }

    const relationships = savedClubs.map((club) => ({
        club_id: club.id,
        competition_id: competition.id,
        season: season
    }));

    const { error: relationshipError } =
        await supabaseAdmin
            .from("club_competitions")
            .upsert(relationships, {
                onConflict: "club_id,competition_id,season"
            });

    if (relationshipError) {
        throw new Error(relationshipError.message);
    }

    console.log(
        `${savedClubs.length} clubes importados - ${competition.name} ${season}`
    );

    return savedClubs;
}