import { GoogleGenAI, Type } from "@google/genai";
import { MathProblem } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMathProblem = async (numbers: number[]): Promise<MathProblem> => {
  try {
    const model = "gemini-3-flash-preview";
    
    const prompt = `
      אתה עוזר למורה למתמטיקה בתיכון (רמת 3 יחידות לימוד).
      המספרים שיצאו בקוביות הם: ${numbers.join(', ')}.
      
      צור תרגיל מתמטי קצר שמשתמש במספרים האלו.
      הנושא יכול להיות: אלגברה בסיסית, גיאומטריה אנליטית (נקודות), סדרות, או הסתברות.
      התרגיל צריך להיות פשוט יחסית ומתאים לחימום בתחילת שיעור.
      
      החזר את התשובה בפורמט JSON בלבד.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: {
              type: Type.STRING,
              description: "The math question in Hebrew"
            },
            answer: {
              type: Type.STRING,
              description: "The final answer/solution to the question"
            },
            topic: {
              type: Type.STRING,
              description: "The mathematical topic (e.g., Algebra, Probability)"
            }
          },
          required: ["question", "answer", "topic"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as MathProblem;
    }
    
    throw new Error("No response from Gemini");

  } catch (error) {
    console.error("Error generating math problem:", error);
    return {
      question: "לא הצלחנו ליצור שאלה כרגע. נסו שוב!",
      answer: "",
      topic: "שגיאה"
    };
  }
};