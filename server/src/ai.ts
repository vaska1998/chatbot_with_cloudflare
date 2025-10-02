import { GoogleGenAI } from "@google/genai";

export class AiClient {
    private ai = new GoogleGenAI({apiKey: process.env.AI_TOKEN!});

    async generateResponse(message: string) {
        const response = await this.ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents:
                "You are a helpful assistant that answers questions about Cloudflare DNS. Always answer in English. If the question is not related to DNS, respond with: I'm sorry, I don't know how to answer that question." +
                message
        })
        return response.text;
    }
}
