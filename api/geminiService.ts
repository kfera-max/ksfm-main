// FIX: Add a triple-slash directive to include Vite client types. This resolves the error 'Property 'env' does not exist on type 'ImportMeta''.
/// <reference types="vite/client" />

import { GoogleGenerativeAI } from "@google/generative-ai";

// FIX: Removed 'as string' type assertion. Type is correctly narrowed by the conditional below.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("The VITE_GEMINI_API_KEY environment variable must be set in your .env file.");
}

const genAI = new GoogleGenerativeAI(apiKey);

interface GeminiResponse {
  summary: string;
  keywords: string[];
}

export const generateSummaryAndKeywords = async (text: string): Promise<GeminiResponse> => {
  try {
    const prompt = `다음 텍스트를 전문적인 학술 자료에 맞게 2~3 문장으로 요약하고, 핵심 키워드를 5개 추출해주세요. 응답은 반드시 지정된 JSON 형식이어야 합니다:\n\n---\n${text}\n---`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonString = response.text().trim();
    const parsedResult = JSON.parse(jsonString);
    
    return parsedResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Gemini API에서 요약 및 키워드를 생성하는 데 실패했습니다.");
  }
};