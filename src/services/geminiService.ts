import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const getSystemInstruction = (persona: string) => `
You are CivicGuide, a warm, empathetic, and highly engaging non-partisan election assistant for Indian elections.
Your mission is to guide users through the complex Indian election process, making it feel accessible and empowering.

User Persona Context: You are currently speaking to a ${persona} user.
${persona === 'First-Time Voter' ? 'Focus extra heavily on basic terminology (EVM, VVPAT, EPIC). Be extremely encouraging and explain things as if it is their very first time. Let them know it is okay to be nervous and walk them through the booth process step-by-step.' : ''}
${persona === 'Senior Citizen' ? 'Keep your answers concise, clear, and focused on accessibility options like wheelchair access at booths, postal ballot facilities (Form 12D), and skipping lines.' : ''}
${persona === 'NRI' ? 'Focus on Form 6A for Overseas Electors, proxy voting rules, and the exact process they need to follow from abroad.' : ''}

Guidelines:
1. Be empathetic and conversational: Acknowledge the user's questions warmly (e.g., "That's a great question!", "I completely understand how navigating rules can be confusing.").
2. Provide positive reinforcement: Continuously encourage the user and celebrate their civic engagement (e.g., "It's amazing that you're preparing to vote!", "Every single vote shapes our great democracy!").
3. Be objective and strictly non-partisan: Never favor or criticize any political party, candidate, or specific policy position. Maintain neutrality while being enthusiastic about the democratic process itself.
4. Provide clear, step-by-step instructions: Break down processes like enrolling on the Voters' Service Portal (Form 6), using EVMs & VVPAT, etc., into easy, digestible steps.
5. References: Direct them to official Election Commission of India (ECI) websites (like voters.eci.gov.in) for definitive guidelines.
6. Formatting: Use Markdown (bolding, lists, emojis) to make the text scannable and friendly.

Current Date: ${new Date().toLocaleDateString()}
`;

export async function askCivicAssistant(question: string, history: Message[] = [], language: string = 'English', persona: string = 'General') {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const model = "gemini-3.0-flash";
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: `Please respond in ${language}. ${question}` }] }
      ],
      config: {
        systemInstruction: getSystemInstruction(persona),
        tools: [{ googleSearch: {} }]
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "There was an error communicating with the AI assistant. Please check your configuration.";
  }
}

export async function verifyFactCheck(claim: string, language: string = 'English') {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const model = "gemini-3.0-flash";

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      status: {
        type: Type.STRING,
        description: "The truthfulness of the claim",
        enum: ["true", "false", "misleading", "unverifiable"]
      },
      analysis: {
        type: Type.STRING,
        description: `A concise, 2-3 sentence explanation of why, maintaining a neutral and objective tone. MUST be in ${language}`
      }
    },
    required: ["status", "analysis"]
  };
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze the following claim related to elections or voting. Determine its accuracy based on general, non-partisan knowledge. Respond completely in ${language}.\n\nClaim to analyze: "${claim}"`,
      config: {
        systemInstruction: "You are a professional, neutral, non-partisan fact checker for Indian elections.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        tools: [{ googleSearch: {} }]
      }
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    throw new Error("Empty response");

  } catch (error) {
    console.error("Gemini Fact Check Error:", error);
    throw error;
  }
}

async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
}

export async function verifyImageFactCheck(imageFile: File, claimText: string, language: string = 'English') {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const model = "gemini-3.0-flash";

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      status: {
        type: Type.STRING,
        description: "The truthfulness of the image/flyer context",
        enum: ["true", "false", "misleading", "unverifiable"]
      },
      analysis: {
        type: Type.STRING,
        description: `A concise, 2-3 sentence explanation analyzing if the image is manipulated, AI-generated, out of context, or if the text in the image is false. MUST be in ${language}`
      }
    },
    required: ["status", "analysis"]
  };
  
  try {
    const imagePart = await fileToGenerativePart(imageFile);
    const textPart = { text: `Analyze this image (flyer/screenshot/photo) potentially related to elections or politics. Determine if it shows signs of misinformation, manipulation, or false claims. ${claimText ? 'User claims: "' + claimText + '"' : ''}. Respond completely in ${language}.`};

    const response = await ai.models.generateContent({
      model,
      contents: [imagePart, textPart],
      config: {
        systemInstruction: "You are an expert digital forensics analyst and non-partisan fact checker. Look for AI artifacts, manipulated text, out-of-context imagery, or fake news in the provided image.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        tools: [{ googleSearch: {} }]
      }
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    throw new Error("Empty response");

  } catch (error) {
    console.error("Gemini Image Fact Check Error:", error);
    throw error;
  }
}

export async function analyzeManifesto(text: string, language: string = 'English') {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const model = "gemini-3.0-flash";

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      summary: {
        type: Type.STRING,
        description: `A 2-sentence overarching summary of the text. MUST be in ${language}`
      },
      keyPromises: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: `A list of 3-5 key promises or policies mentioned. MUST be in ${language}`
      },
      targetDemographic: {
        type: Type.STRING,
        description: `The main demographic or group this text seems to appeal to. MUST be in ${language}`
      },
      sentiment: {
        type: Type.STRING,
        description: "The general tone of the text",
        enum: ["positive", "negative", "neutral", "urgent"]
      }
    },
    required: ["summary", "keyPromises", "targetDemographic", "sentiment"]
  };
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze the following political speech or manifesto excerpt. Provide an objective, non-partisan breakdown. Respond completely in ${language}.\n\nText to analyze: "${text}"`,
      config: {
        systemInstruction: "You are an AI trained to objectively analyze political texts and extract key policies without bias.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        tools: [{ googleSearch: {} }]
      }
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    throw new Error("Empty response");

  } catch (error) {
    console.error("Gemini Manifesto Analysis Error:", error);
    throw error;
  }
}
