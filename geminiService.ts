import { GoogleGenAI, Type, Schema } from "@google/genai";
import { EventDetails, AIPackageRecommendation } from "../types";

// Initialize Gemini Client
// Note: In a production environment, API calls might be proxied through a backend 
// to keep the key secure, but for this SPA scaffold, we use the env var directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recommendationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    packageName: { type: Type.STRING, description: "Creative name for the DJ package (e.g. Gold Tier, Platinum Wedding)" },
    priceEstimate: { type: Type.NUMBER, description: "Estimated price in USD based on complexity" },
    description: { type: Type.STRING, description: "A compelling marketing description of the package" },
    includedServices: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of equipment and services included"
    },
    staffRequired: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Roles needed (e.g. DJ, MC, Lighting Tech)"
    },
    reasoning: { type: Type.STRING, description: "Why this specific package fits the user's request" }
  },
  required: ["packageName", "priceEstimate", "description", "includedServices", "staffRequired", "reasoning"]
};

export const getPackageRecommendation = async (details: EventDetails): Promise<AIPackageRecommendation> => {
  const modelId = "gemini-2.5-flash";
  
  const prompt = `
    You are the expert sales AI for YADI ENTERTAINMENT, a premium DJ and event production company.
    Based on the following event details, recommend the perfect service package.
    
    Pricing Guidelines (Internal Use):
    - Base DJ rate: $150/hr
    - Weddings have a premium multiplier of 1.5x due to coordination needs.
    - Lighting/Production adds $500-$2000 depending on guest count (>100 guests needs more sound).
    - Corporate events usually require AV support.
    
    Event Details:
    - Type: ${details.eventType}
    - Guests: ${details.guestCount}
    - Date: ${details.date}
    - Venue: ${details.venue}
    - Vibe/Requests: ${details.vibeDescription}
    - User Budget: $${details.budget}

    If the budget is too low for the requirements, recommend a realistic package but mention in reasoning that it might exceed budget or offers the best value.
    Be enthusiastic and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recommendationSchema,
        temperature: 0.7, // Creative but structured
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIPackageRecommendation;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    // Fallback in case of API failure
    return {
      packageName: "Standard Event Package",
      priceEstimate: 1500,
      description: "A solid baseline package for your event including professional sound and lighting.",
      includedServices: ["4 Hours DJ", "Standard Sound System", "Dance Floor Lighting"],
      staffRequired: ["DJ"],
      reasoning: "We encountered a momentary issue generating a custom quote, but this is our most popular starting point."
    };
  }
};