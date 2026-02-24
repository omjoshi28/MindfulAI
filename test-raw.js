
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const API_KEY = process.env.VITE_GEMINI_API_KEY;
const MODEL = "gemini-1.5-flash";

console.log(`Testing Raw API for ${MODEL}...`);
console.log(`Key: ${API_KEY ? API_KEY.substring(0, 10) + '...' : 'MISSING'}`);

async function testRaw() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

    const payload = {
        contents: [{
            parts: [{ text: "Hello" }]
        }]
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        console.log(`Status: ${response.status} ${response.statusText}`);

        const text = await response.text();
        console.log('Response Body:');
        console.log(text);

    } catch (e) {
        console.error('Fetch Error:', e.message);
    }
}

testRaw();
