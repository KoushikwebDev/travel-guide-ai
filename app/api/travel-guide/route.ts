import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { z } from "zod";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey || "");

// Zod schema for structured itinerary
const itinerarySchema = z.object({
    overview: z.object({
        season: z.string(),
        weather: z.string(),
        introduction: z.string(),
    }),
    dailyItinerary: z.array(
        z.object({
            day: z.number(),
            title: z.string(),
            activities: z.array(z.string()),
            meals: z.string().optional(),
        })
    ),
    hiddenGems: z.array(
        z.object({
            name: z.string(),
            description: z.string(),
            category: z.string(), // e.g., "Food", "Attraction", "Shopping"
        })
    ),
    tips: z.object({
        transportation: z.array(z.string()),
        safety: z.array(z.string()),
        packing: z.array(z.string()),
    }),
    referenceLinks: z.array(
        z.object({
            title: z.string(),
            url: z.string(),
            description: z.string(),
        })
    ),
});

export type Itinerary = z.infer<typeof itinerarySchema>;

export async function POST(req: Request) {
    if (!apiKey) {
        return NextResponse.json(
            { error: "Gemini API key is not configured" },
            { status: 500 }
        );
    }

    try {
        const { from, to, startDate, endDate, people, budget, transportation } =
            await req.json();

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: "object",
                    properties: {
                        overview: {
                            type: "object",
                            properties: {
                                season: { type: "string" },
                                weather: { type: "string" },
                                introduction: { type: "string" },
                            },
                            required: ["season", "weather", "introduction"],
                        },
                        dailyItinerary: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    day: { type: "number" },
                                    title: { type: "string" },
                                    activities: {
                                        type: "array",
                                        items: { type: "string" },
                                    },
                                    meals: { type: "string" },
                                },
                                required: ["day", "title", "activities"],
                            },
                        },
                        hiddenGems: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    name: { type: "string" },
                                    description: { type: "string" },
                                    category: { type: "string" },
                                },
                                required: ["name", "description", "category"],
                            },
                        },
                        tips: {
                            type: "object",
                            properties: {
                                transportation: {
                                    type: "array",
                                    items: { type: "string" },
                                },
                                safety: {
                                    type: "array",
                                    items: { type: "string" },
                                },
                                packing: {
                                    type: "array",
                                    items: { type: "string" },
                                },
                            },
                            required: ["transportation", "safety", "packing"],
                        },
                        referenceLinks: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    title: { type: "string" },
                                    url: { type: "string" },
                                    description: { type: "string" },
                                },
                                required: ["title", "url", "description"],
                            },
                        },
                    },
                    required: [
                        "overview",
                        "dailyItinerary",
                        "hiddenGems",
                        "tips",
                        "referenceLinks",
                    ],
                } as any,
            },
        });

        const prompt = `
      You are an expert AI Travel Guide. Create a personalized, detailed, and exciting travel itinerary.
      
      User Details:
      - Origin: ${from}
      - Destination: ${to}
      - Dates: ${startDate} to ${endDate}
      - Travelers: ${people}
      - Budget: ${budget}
      - Transportation: ${transportation}

      Instructions:
      1. Analyze the dates to determine the season and weather at the destination.
      2. Create a day-by-day itinerary that fits the budget and traveler count.
      3. Suggest 3-5 hidden gems (local restaurants, attractions, or experiences).
      4. Provide practical travel tips for transportation, safety, and packing.
      5. Include 4-6 helpful reference links (booking sites, weather, local guides, transportation apps).
      6. Be enthusiastic and inspiring!
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse and validate the JSON response
        const jsonData = JSON.parse(text);
        const validatedData = itinerarySchema.parse(jsonData);

        return NextResponse.json({ result: validatedData });
    } catch (error) {
        console.error("Error generating travel guide:", error);
        return NextResponse.json(
            { error: "Failed to generate travel guide" },
            { status: 500 }
        );
    }
}
