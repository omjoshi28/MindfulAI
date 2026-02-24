
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const API_KEY = process.env.VITE_GEMINI_API_KEY;
console.log('Key:', API_KEY ? API_KEY.substring(0, 10) + '...' : 'MISSING');

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function run() {
    try {
        const result = await model.generateContent("Hi");
        console.log('SUCCESS');
    } catch (e) {
        console.log('ERROR_MSG_START');
        console.log(e.message);
        console.log('ERROR_MSG_END');
    }
}

run();
