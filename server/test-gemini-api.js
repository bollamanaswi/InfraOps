import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from './src/config/env.config.ts';

async function testGeminiAPI() {
    console.log('🧪 Testing Gemini API Key...\n');

    // Basic validation
    console.log('1. Basic API Key Validation:');
    console.log(`   ✓ API Key exists: ${env.GEMINI_API_KEY ? 'Yes' : 'No'}`);
    console.log(`   ✓ API Key length: ${env.GEMINI_API_KEY.length} characters`);
    console.log(`   ✓ API Key format: ${env.GEMINI_API_KEY.startsWith('AIza') ? 'Valid format' : 'Invalid format'}\n`);

    // Initialize Gemini AI
    console.log('2. Initializing Google Generative AI:');
    try {
        const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
        console.log('   ✓ GoogleGenerativeAI instance created successfully\n');

        // Get model
        console.log('3. Getting Generative Model:');
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });
        console.log('   ✓ Gemini Pro model obtained successfully\n');

        // Test API call
        console.log('4. Testing API Call:');
        console.log('   Making request to Gemini API...');

        const prompt = 'Hello! Please respond with "Gemini API is working correctly" to confirm the connection.';
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('   ✓ API call successful!');
        console.log(`   📝 Response: ${text}\n`);

        console.log('🎉 All tests passed! Gemini API key is valid and working.');

    } catch (error) {
        console.error('❌ Error testing Gemini API:');

        if (error.message.includes('API_KEY_INVALID')) {
            console.error('   🔑 API key is invalid');
        } else if (error.message.includes('PERMISSION_DENIED')) {
            console.error('   🚫 API key does not have proper permissions');
        } else if (error.message.includes('QUOTA_EXCEEDED')) {
            console.error('   📊 API quota has been exceeded');
        } else if (error.message.includes('BILLING_NOT_ACTIVE')) {
            console.error('   💳 Billing is not active for this project');
        } else {
            console.error(`   💥 Error: ${error.message}`);
        }


        process.exit(1);
    }
}

testGeminiAPI();