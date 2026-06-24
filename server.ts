import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Google Gen AI client with the server-side API key
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to handle JSON payloads, allowing large files (images)
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ limit: "10mb", extended: true }));

  // API Route: Analyze Food Image
  app.post("/api/analyze-food", async (req, res) => {
    try {
      const { image, mimeType } = req.body;

      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured on the server. Please add your key in Settings > Secrets."
        });
      }

      if (!image || !mimeType) {
        return res.status(400).json({ error: "Missing image data or mimeType in request body." });
      }

      // Convert base64 data to the format expected by the SDK
      const cleanBase64 = image.replace(/^data:image\/\w+;base64,/, "");

      const imagePart = {
        inlineData: {
          mimeType: mimeType,
          data: cleanBase64,
        },
      };

      const prompt = `Analyze this food photograph. Estimate its nutritional value including total calories (kcal) and macronutrients: protein (g), carbohydrates (g), and fats (g).
Provide a reasonable estimated serving size (e.g., '1 bowl', '2 chapatis', '1 plate of 150g').
Give a clear description of the recognized ingredients and preparation.
Since this application focuses on everyday foods eaten in India (e.g. roti, sabzi, dal, rice preparations, street foods, regional snacks, paneer, chicken curry, etc.), prioritize identifying Indian preparations if applicable. Be highly objective and realistic about Indian cooking oil/ghee usage in calorie estimates.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [imagePart, prompt],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Clean, human-readable name of the dish (e.g. 'Aloo Paratha', 'Chicken Biryani')" },
              calories: { type: Type.INTEGER, description: "Estimated total calories in kcal" },
              protein: { type: Type.INTEGER, description: "Estimated protein in grams" },
              carbs: { type: Type.INTEGER, description: "Estimated carbohydrates in grams" },
              fats: { type: Type.INTEGER, description: "Estimated fats in grams" },
              servingSize: { type: Type.STRING, description: "Estimated serving size represented by the photo" },
              description: { type: Type.STRING, description: "Brief description of the food item, highlighting key ingredients seen" },
              confidence: { type: Type.INTEGER, description: "Confidence rating of this estimation from 1 to 100" }
            },
            required: ["name", "calories", "protein", "carbs", "fats", "servingSize", "description", "confidence"]
          }
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("No response received from Gemini API");
      }

      const resultJson = JSON.parse(resultText);
      return res.json(resultJson);
    } catch (error: any) {
      console.error("Error analyzing food image:", error);
      return res.status(500).json({
        error: error.message || "Failed to analyze food image. Please try again."
      });
    }
  });

  // API Route: Get Indian Recipe Tips Based on Consumed Foods & Macro Target
  app.post("/api/recipe-tips", async (req, res) => {
    try {
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured on the server. Please add your key in Settings > Secrets."
        });
      }

      const { consumedToday, targets } = req.body;
      const parsedConsumed = consumedToday || [];
      const parsedTargets = targets || { calories: 2000, protein: 60, carbs: 250, fats: 65 };

      // Calculate total consumed so far
      let consumedCal = 0;
      let consumedProtein = 0;
      let consumedCarbs = 0;
      let consumedFats = 0;

      for (const item of parsedConsumed) {
        consumedCal += item.calories || 0;
        consumedProtein += item.protein || 0;
        consumedCarbs += item.carbs || 0;
        consumedFats += item.fats || 0;
      }

      // Calculate remaining
      const remainingCal = Math.max(0, parsedTargets.calories - consumedCal);
      const remainingProtein = Math.max(0, parsedTargets.protein - consumedProtein);
      const remainingCarbs = Math.max(0, parsedTargets.carbs - consumedCarbs);
      const remainingFats = Math.max(0, parsedTargets.fats - consumedFats);

      const prompt = `You are an expert Indian dietitian and chef.
The user is tracking their daily calories and macronutrients.
Here is what they have consumed so far today:
${parsedConsumed.length > 0 ? JSON.stringify(parsedConsumed.map((f: any) => ({ name: f.name, calories: f.calories, protein: f.protein, carbs: f.carbs, fats: f.fats }))) : "Nothing yet"}

Their targets:
- Daily Calories: ${parsedTargets.calories} kcal
- Daily Protein: ${parsedTargets.protein}g
- Daily Carbs: ${parsedTargets.carbs}g
- Daily Fats: ${parsedTargets.fats}g

Their remaining requirements:
- Calories needed: ${remainingCal} kcal
- Protein needed: ${remainingProtein}g
- Carbs needed: ${remainingCarbs}g
- Fats needed: ${remainingFats}g

Please provide 3 recipe recommendations for their NEXT meal/snack using standard, everyday Indian foods (e.g., Moong Dal, Roti, Paneer, Egg Bhurji, Soya Chunks, Chana Masala, Sprouts Salad, Oats Upma, Idli, Raita, etc.) to help them perfectly meet or stay on track with these calorie and macro goals.
Ensure each option lists detailed ingredients, simple preparation steps, and a clear explanation of why it fits their current remaining macronutrient balance (e.g. if they need protein, suggest a high-protein Indian dish like Paneer Bhurji or Soya Chaap).
Limit recommendations to simple, healthy preparations commonly eaten in India.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the suggested Indian dish" },
                calories: { type: Type.INTEGER, description: "Calories per serving in kcal" },
                protein: { type: Type.INTEGER, description: "Protein content in grams" },
                carbs: { type: Type.INTEGER, description: "Carbohydrates content in grams" },
                fats: { type: Type.INTEGER, description: "Fats content in grams" },
                prepTime: { type: Type.STRING, description: "Preparation & cooking time (e.g. '15 mins')" },
                ingredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of common ingredients in Indian household measurements (e.g., '1 cup boiled chana')"
                },
                instructions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Simple step-by-step cooking instructions"
                },
                whyRecommended: { type: Type.STRING, description: "Why this fits their remaining targets perfectly" }
              },
              required: ["name", "calories", "protein", "carbs", "fats", "prepTime", "ingredients", "instructions", "whyRecommended"]
            }
          }
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("No response received from Gemini API");
      }

      const resultJson = JSON.parse(resultText);
      return res.json(resultJson);
    } catch (error: any) {
      console.error("Error generating recipe tips:", error);
      return res.status(500).json({
        error: error.message || "Failed to generate recipe recommendations. Please try again."
      });
    }
  });

  // Integrate Vite for development, or serve built assets for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
