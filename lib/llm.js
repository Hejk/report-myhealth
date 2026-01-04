import OpenAI from 'openai';

const apiKey = process.env.DEEPSEEK_API_KEY || 'sk-placeholder';
const baseURL = process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1';

// Initialize OpenAI client
const client = new OpenAI({
    apiKey: apiKey,
    baseURL: baseURL,
    dangerouslyAllowBrowser: true // Only for demo; in production, keep server-side
});

export const callLLM = async (messages, model = "qwen-max") => {
    try {
        console.log(`🤖 callLLM invoked with model: ${model}`);
        console.log(`API Key configured: ${!!process.env.DEEPSEEK_API_KEY}`);

        if (!process.env.DEEPSEEK_API_KEY) {
            console.warn("⚠️ No API Key found. Using Mock Mode.");
            return null; // Return null to signal mock fallback
        }

        console.log(`📡 Calling ${model} API...`);
        const completion = await client.chat.completions.create({
            messages: messages,
            model: model, // Support both text and vision models
            temperature: 0.7,
        });

        const response = completion.choices[0].message.content;
        console.log(`✅ LLM response received (${response.length} chars)`);
        return response;
    } catch (error) {
        console.error("❌ LLM Call Failed:", error.message);
        console.error("Error details:", error);
        return null;
    }
};
