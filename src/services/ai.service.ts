
import { Injectable } from '@angular/core';
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../models/types';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private ai = new GoogleGenAI({ apiKey: (window as any).process?.env?.API_KEY || '' });

  async analyzeFridge(base64Image: string): Promise<{ ingredients: string[], recipes: Recipe[] }> {
    const prompt = `Analyze this fridge image. Identify all visible food ingredients. 
    Then, suggest 6 distinct recipes that can be made using these ingredients. 
    Include some recipes that might need 1 or 2 common missing ingredients.
    Return the data in the specified JSON format.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        detectedIngredients: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        recipes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
              prepTime: { type: Type.INTEGER },
              calories: { type: Type.INTEGER },
              dietaryTags: { type: Type.ARRAY, items: { type: Type.STRING } },
              ingredients: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    isMissing: { type: Type.BOOLEAN }
                  },
                  required: ['name', 'isMissing']
                }
              },
              steps: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['id', 'name', 'difficulty', 'prepTime', 'calories', 'ingredients', 'steps', 'dietaryTags']
          }
        }
      },
      required: ['detectedIngredients', 'recipes']
    };

    const result = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            { inlineData: { mimeType: 'image/jpeg', data: base64Image } }
          ]
        }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema
      }
    });

    const parsed = JSON.parse(result.text);
    
    // Add placeholder images since Gemini text models don't return binary images
    const recipesWithImages = parsed.recipes.map((r: Recipe) => ({
      ...r,
      imageUrl: `https://picsum.photos/seed/${r.id}/600/400`
    }));

    return {
      ingredients: parsed.detectedIngredients,
      recipes: recipesWithImages
    };
  }
}
