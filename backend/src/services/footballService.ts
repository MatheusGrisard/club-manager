import "dotenv/config";

const API_URL = process.env.FOOTBALL_API_URL;
const API_KEY = process.env.FOOTBALL_API_KEY;

export async function footballRequest(endpoint: string) {
    if (!API_URL || !API_KEY) {
        throw new Error("API-Football não configurada.");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        method: "GET",
        headers: {
            "x-apisports-key": API_KEY
        }
    });

    if (!response.ok) {
        throw new Error(`Erro na API-Football: ${response.status}`);
    }

    const data = await response.json();

    if (data.errors && Object.keys(data.errors).length > 0) {
        throw new Error(JSON.stringify(data.errors));
    }

    return data.response;
}