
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
console.log('API Key present:', !!API_KEY);

if (!API_KEY) {
    console.error('Error: VITE_GEMINI_API_KEY is missing in .env');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

async function testConnection() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
        console.log('Model initialized: gemini-1.0-pro');

        const prompt = "Hello, can you hear me?";
        console.log(`Sending prompt: "${prompt}"`);

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('Response received successfully!');
        console.log('Response:', text);
    } catch (error) {
        console.error('Connection failed!');
        console.error('Error details:', error.message);
        if (error.status) console.error('Status:', error.status);
        if (error.errorDetails) console.error('Details:', JSON.stringify(error.errorDetails, null, 2));
    }
}

testConnection();
