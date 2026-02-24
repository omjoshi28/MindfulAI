
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

const API_KEY = process.env.VITE_GEMINI_API_KEY;

console.log('Testing Gemini API Connection...');

if (!API_KEY) {
    console.error('Error: VITE_GEMINI_API_KEY is missing in .env');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

const modelsToTest = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-1.0-pro"];

async function testAllModels() {
    for (const modelName of modelsToTest) {
        console.log(`\nTesting model: ${modelName}...`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });

            const prompt = "Hello";
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            console.log(`SUCCESS: ${modelName} is working!`);
            console.log('Response:', text);
            // If one works, we might want to recommend it
        } catch (error) {
            console.error(`FAILED: ${modelName}`);
            console.error('Error message:', error.message);
        }
    }
}

testAllModels();
