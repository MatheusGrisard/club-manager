import {
    importClubs
} from "../services/importService";

async function main() {
    try {
        console.log("Iniciando importação de clubes...");

        console.log("\nImportando Série A...");

        const serieA = await importClubs(71, 2024);

        console.table(serieA);

        console.log("\nImportando Série B...");

        const serieB = await importClubs(72, 2024);

        console.table(serieB);

        console.log(
            `\nTotal de clubes: ${serieA.length + serieB.length}`
        );

        console.log("Importação concluída!");

    } catch (error) {
        console.error("Erro na importação:", error);
        process.exitCode = 1;
    }
}

main();