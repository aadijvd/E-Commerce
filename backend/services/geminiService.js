let aiClient;

const getAIClient = async () => {
    if(!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not defined in the environment variables.');
    }

    if (!aiClient) {
        const { GoogleGenAI } = await import("@google/genai");
        aiClient = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
        });
    }

    return aiClient;
};

const generateProductDescription = async ({ name, category, price }) => {
    const client = await getAIClient();

    const prompt = `Generate a description for a product with the following details:
- Name: ${name}
- Category: ${category}
- Price: $${price}

Requirements:
- The description should be engaging and persuasive.
- It should be 180 words.
- Avoid using generic phrases like "high quality" or "best in class".`;

const response = await client.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
        temperature: 0.7,
        maxOutputTokens: 500,
    },
});
console.log("Generated text:", response.text);
const description = response.text?.trim();
if (!description) {
    throw new Error('Failed to generate product description.');
}
return description;

};

module.exports = {
    generateProductDescription,
};