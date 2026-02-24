
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });
const API_KEY = process.env.VITE_GEMINI_API_KEY;

async function listModels() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.models) {
            const modelNames = data.models.map(m => m.name).join('\n');
            console.log(modelNames);
            fs.writeFileSync('available_models_clean.txt', modelNames);
        } else {
            console.log("No models found", data);
        }
    } catch (e) {
        console.error(e);
    }
}
listModels();
