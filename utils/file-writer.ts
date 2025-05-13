import * as fs from "fs";
import * as path from "path";

// path-injection Unvalidated input in path value creation risks unintended file/directory access

/**
 * Scrive il contenuto in un file specificato.
 * @param filePath Percorso del file in cui scrivere.
 * @param content Contenuto da scrivere nel file.
 */
export const writeToFile = (filePath: string, content: string): void => {
    const dir = path.dirname(filePath);

    // Crea la directory se non esiste
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    // Scrive il contenuto nel file
    fs.writeFileSync(filePath, content, "utf8");
    console.log(`File written successfully to: ${filePath}`);
};