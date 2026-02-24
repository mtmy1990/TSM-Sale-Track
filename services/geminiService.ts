
import { GoogleGenAI } from "@google/genai";
import { Sale } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSalesInsights = async (sales: Sale[]) => {
  const salesSummary = sales.map(s => `${s.phoneName} sold for $${s.amount} to ${s.customerName}`).join('\n');
  
  const prompt = `
    Analyze the following mobile phone sales data for today:
    ${salesSummary}
    
    Provide a brief (max 3 sentences) analysis of the sales trends, top performing products, and a suggestion for tomorrow's strategy.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insights Error:", error);
    return "Unable to generate insights at the moment.";
  }
};
