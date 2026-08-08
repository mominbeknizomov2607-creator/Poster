import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. AI features will fallback gracefully.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "dummy-key-for-initialization",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 1. Generate Poster Designs Endpoint (Generates 3 Variations: Modern, Minimal, Creative)
app.post("/api/generate-poster-designs", async (req, res) => {
  try {
    const {
      topic = "Special Promo",
      headline = "Special Discount",
      subtext = "Don't miss out on our limited offer",
      category = "Advertisement",
      colorScheme = "Vibrant Modern",
      style = "Modern",
      format = "1:1",
      customImage = "",
    } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      // Fallback generator when API key is missing
      return res.json({
        success: true,
        isFallback: true,
        variations: generateFallbackVariations(topic, headline, subtext, category, format, customImage),
      });
    }

    const ai = getGeminiClient();

    const systemPrompt = `You are a world-class graphic designer specializing in poster design, branding, and typography.
Your task is to take a user's prompt and create 3 distinct professional poster design variations ("Modern", "Minimal", "Creative").
For each variation, generate precise canvas element coordinates (percentages 0-100 relative to poster container), background styling, typography, shapes, badges, icons, and layout hierarchy.

Aspect ratio requested: ${format}.
Category: ${category}.
Topic: ${topic}.
Main Headline: ${headline}.
Subtext: ${subtext}.
Color Preference: ${colorScheme}.

For each variation:
1. Modern: Bold typography, clean shapes, vibrant accent badge, sleek background gradient.
2. Minimal: High contrast, elegant spacing, subtle border framing, refined typographic scale.
3. Creative: Expressive color pop, dynamic shape overlays, badge elements, creative background pattern.

Return an array of 3 variation objects. Each element must have x, y (0-100 percentage positions), width, height (0-100 percentage), content, fontSize, textColor, backgroundColor, shapeType, zIndex, etc.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            variations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  styleName: { type: Type.STRING },
                  description: { type: Type.STRING },
                  background: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      color: { type: Type.STRING },
                      gradientColors: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      gradientAngle: { type: Type.INTEGER },
                      patternType: { type: Type.STRING },
                      overlayColor: { type: Type.STRING },
                      overlayOpacity: { type: Type.NUMBER },
                    },
                    required: ["type"],
                  },
                  elements: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        type: { type: Type.STRING }, // text, shape, badge, icon, image
                        content: { type: Type.STRING },
                        x: { type: Type.NUMBER },
                        y: { type: Type.NUMBER },
                        width: { type: Type.NUMBER },
                        height: { type: Type.NUMBER },
                        rotation: { type: Type.NUMBER },
                        zIndex: { type: Type.INTEGER },
                        fontSize: { type: Type.NUMBER },
                        fontWeight: { type: Type.STRING },
                        textColor: { type: Type.STRING },
                        textAlign: { type: Type.STRING },
                        backgroundColor: { type: Type.STRING },
                        borderColor: { type: Type.STRING },
                        borderWidth: { type: Type.NUMBER },
                        borderRadius: { type: Type.NUMBER },
                        shapeType: { type: Type.STRING },
                      },
                      required: ["type", "content", "x", "y", "width", "height", "zIndex"],
                    },
                  },
                },
                required: ["styleName", "description", "background", "elements"],
              },
            },
          },
          required: ["variations"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    
    // Normalize and attach unique IDs
    const variations = (parsed.variations || []).map((v: any, index: number) => ({
      id: `var-${Date.now()}-${index}`,
      styleName: v.styleName || (index === 0 ? "Modern" : index === 1 ? "Minimal" : "Creative"),
      description: v.description || "AI generated layout for your poster.",
      background: {
        type: v.background?.type || "gradient",
        color: v.background?.color || "#0f172a",
        gradient: v.background?.gradientColors ? {
          type: "linear",
          colors: v.background.gradientColors,
          angle: v.background.gradientAngle || 135,
        } : {
          type: "linear",
          colors: index === 0 ? ["#0f172a", "#1e293b", "#020617"] : index === 1 ? ["#18181b", "#27272a", "#09090b"] : ["#312e81", "#4338ca", "#0f172a"],
          angle: 135
        },
        patternType: v.background?.patternType || "grid",
        overlayColor: v.background?.overlayColor || "#38bdf8",
        overlayOpacity: v.background?.overlayOpacity || 0.1,
      },
      elements: (v.elements || []).map((el: any, elIdx: number) => ({
        id: `el-${Date.now()}-${index}-${elIdx}`,
        type: el.type || "text",
        content: el.content || "",
        x: Math.max(2, Math.min(90, el.x || 10)),
        y: Math.max(2, Math.min(90, el.y || 10)),
        width: Math.max(10, Math.min(95, el.width || 80)),
        height: Math.max(5, Math.min(95, el.height || 15)),
        rotation: el.rotation || 0,
        zIndex: el.zIndex || elIdx + 1,
        fontSize: el.fontSize || 24,
        fontWeight: el.fontWeight || (el.type === "badge" ? "800" : "700"),
        textColor: el.textColor || "#ffffff",
        textAlign: el.textAlign || "left",
        backgroundColor: el.backgroundColor || "transparent",
        borderColor: el.borderColor || "transparent",
        borderWidth: el.borderWidth || 0,
        borderRadius: el.borderRadius || 12,
        shapeType: el.shapeType || "rectangle",
      })),
    }));

    return res.json({ success: true, variations });
  } catch (err: any) {
    console.error("Error generating poster designs:", err);
    res.json({
      success: true,
      isFallback: true,
      errorMsg: err.message,
      variations: generateFallbackVariations(req.body.topic, req.body.headline, req.body.subtext, req.body.category, req.body.format, req.body.customImage),
    });
  }
});

// 2. AI Poster Improvement Assistant Endpoint
app.post("/api/ai-improve-poster", async (req, res) => {
  try {
    const { prompt, currentPoster } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        success: true,
        advice: "AI suggestion: Enhanced contrast, balanced font scales, and added a sleek accent badge to elevate hierarchy.",
        suggestedChanges: {
          addedElements: [
            {
              id: `el-added-${Date.now()}`,
              type: "badge",
              content: "✨ AI ENHANCED",
              x: 10,
              y: 5,
              width: 25,
              height: 5,
              zIndex: 10,
              backgroundColor: "#f59e0b",
              textColor: "#000000",
              borderRadius: 20,
              fontSize: 14,
              fontWeight: "900",
              textAlign: "center",
            },
          ],
        },
      });
    }

    const ai = getGeminiClient();

    const requestPrompt = `You are an AI Poster Design Assistant inside an active poster editor.
The user wants to improve their current poster with the instruction: "${prompt}".

Current poster structure:
Title: ${currentPoster?.title}
Category: ${currentPoster?.category}
Background: ${JSON.stringify(currentPoster?.background)}
Elements: ${JSON.stringify(currentPoster?.elements?.map((e: any) => ({ type: e.type, content: e.content, x: e.x, y: e.y })))}

Provide concrete design advice and suggestions (e.g. contrast improvement, color palette tweaks, typography alignment) and optionally return any new element or modified elements.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: requestPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: { type: Type.STRING },
            suggestedBgColor: { type: Type.STRING },
            addedBadgeText: { type: Type.STRING },
            suggestedPrimaryColor: { type: Type.STRING },
          },
          required: ["advice"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");

    return res.json({
      success: true,
      advice: parsed.advice || "Updated design with improved contrast and visual hierarchy.",
      suggestedChanges: {
        addedElements: parsed.addedBadgeText ? [
          {
            id: `badge-ai-${Date.now()}`,
            type: "badge",
            content: parsed.addedBadgeText,
            x: 10,
            y: 6,
            width: 30,
            height: 6,
            zIndex: 15,
            backgroundColor: parsed.suggestedPrimaryColor || "#38bdf8",
            textColor: "#0f172a",
            borderRadius: 20,
            fontSize: 14,
            fontWeight: "900",
            textAlign: "center",
          }
        ] : [],
      },
    });
  } catch (err: any) {
    console.error("Error improving poster:", err);
    res.status(500).json({ error: "Failed to improve poster with AI" });
  }
});

// 3. AI Design Prompt Generator Endpoint
app.post("/api/generate-design-prompt", async (req, res) => {
  try {
    const { topic = "Modern Coffee Shop Discount" } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        success: true,
        prompt: `A high-impact professional poster design for ${topic}, modern aesthetic, ultra-clean typography, vibrant visual hierarchy, cinematic studio lighting, vector graphics, 8k resolution, award-winning advertising layout.`,
        negativePrompt: "blurry, cluttered, low resolution, messy text, ugly colors, distorted proportions, low quality",
        suggestedStyle: "Modern Minimalist",
        suggestedColors: ["#0f172a", "#38bdf8", "#f59e0b", "#ffffff"],
        suggestedFonts: ["Montserrat", "Plus Jakarta Sans", "Playfair Display"],
      });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Create an expert AI image/design prompt for generating high-quality poster visuals based on this topic: "${topic}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING },
            negativePrompt: { type: Type.STRING },
            suggestedStyle: { type: Type.STRING },
            suggestedColors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            suggestedFonts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["prompt", "negativePrompt", "suggestedStyle", "suggestedColors", "suggestedFonts"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({ success: true, ...parsed });
  } catch (err: any) {
    console.error("Error generating design prompt:", err);
    res.status(500).json({ error: "Failed to generate design prompt" });
  }
});

// Fallback Variation Generator
function generateFallbackVariations(
  topic: string,
  headline: string,
  subtext: string,
  category: string,
  format: string,
  customImage?: string
) {
  const hText = headline || topic || "SPECIAL ANNOUNCEMENT";
  const sText = subtext || "Limited time offer • Join us today";

  return [
    {
      id: `var-mod-${Date.now()}`,
      styleName: "Modern",
      description: "Bold layout with vibrant neon gradient backdrop and strong typography.",
      background: {
        type: "gradient",
        gradient: {
          type: "linear",
          colors: ["#0f172a", "#1e293b", "#020617"],
          angle: 135,
        },
        patternType: "grid",
        overlayColor: "#38bdf8",
        overlayOpacity: 0.15,
      },
      elements: [
        {
          id: "badge-mod-1",
          type: "badge",
          content: `🔥 ${category.toUpperCase()} SPECIAL`,
          x: 10,
          y: 8,
          width: 32,
          height: 6,
          zIndex: 5,
          backgroundColor: "#f59e0b",
          textColor: "#000000",
          borderRadius: 20,
          fontSize: 14,
          fontWeight: "800",
          textAlign: "center",
        },
        {
          id: "head-mod-1",
          type: "text",
          content: hText.toUpperCase(),
          x: 10,
          y: 17,
          width: 80,
          height: 20,
          zIndex: 5,
          fontSize: 46,
          fontWeight: "900",
          textColor: "#ffffff",
          textAlign: "left",
          lineHeight: 1.1,
        },
        {
          id: "sub-mod-1",
          type: "text",
          content: sText,
          x: 10,
          y: 40,
          width: 80,
          height: 12,
          zIndex: 5,
          fontSize: 18,
          fontWeight: "400",
          textColor: "#cbd5e1",
          lineHeight: 1.4,
        },
        ...(customImage ? [{
          id: "img-mod-1",
          type: "image",
          content: customImage,
          x: 10,
          y: 55,
          width: 80,
          height: 28,
          zIndex: 4,
          borderRadius: 16,
          objectFit: "cover",
        }] : [
          {
            id: "cta-mod-1",
            type: "badge",
            content: "CLICK HERE TO LEARN MORE",
            x: 20,
            y: 75,
            width: 60,
            height: 8,
            zIndex: 6,
            backgroundColor: "#38bdf8",
            textColor: "#0f172a",
            borderRadius: 12,
            fontSize: 16,
            fontWeight: "800",
            textAlign: "center",
          }
        ]),
      ],
    },
    {
      id: `var-min-${Date.now()}`,
      styleName: "Minimal",
      description: "Clean, high-contrast monochrome design with subtle border frame.",
      background: {
        type: "gradient",
        gradient: {
          type: "linear",
          colors: ["#18181b", "#27272a", "#09090b"],
          angle: 180,
        },
        patternType: "dots",
        overlayColor: "#ffffff",
        overlayOpacity: 0.05,
      },
      elements: [
        {
          id: "frame-min-1",
          type: "shape",
          content: "",
          x: 4,
          y: 4,
          width: 92,
          height: 92,
          zIndex: 1,
          shapeType: "rectangle",
          backgroundColor: "transparent",
          borderColor: "#e4e4e7",
          borderWidth: 2,
          borderRadius: 16,
        },
        {
          id: "head-min-1",
          type: "text",
          content: hText.toUpperCase(),
          x: 10,
          y: 25,
          width: 80,
          height: 22,
          zIndex: 5,
          fontSize: 42,
          fontWeight: "900",
          textColor: "#f4f4f5",
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: 2,
        },
        {
          id: "sub-min-1",
          type: "text",
          content: sText,
          x: 15,
          y: 52,
          width: 70,
          height: 12,
          zIndex: 5,
          fontSize: 16,
          fontWeight: "400",
          textColor: "#a1a1aa",
          textAlign: "center",
          lineHeight: 1.5,
        },
      ],
    },
    {
      id: `var-crt-${Date.now()}`,
      styleName: "Creative",
      description: "Vibrant multi-color pop layout with decorative glass elements.",
      background: {
        type: "gradient",
        gradient: {
          type: "linear",
          colors: ["#4c1d95", "#581c87", "#0f172a"],
          angle: 135,
        },
        patternType: "mesh",
        overlayColor: "#a855f7",
        overlayOpacity: 0.2,
      },
      elements: [
        {
          id: "circle-crt-1",
          type: "shape",
          content: "",
          x: 25,
          y: 10,
          width: 50,
          height: 50,
          zIndex: 1,
          shapeType: "circle",
          backgroundColor: "rgba(168, 85, 247, 0.2)",
          borderColor: "#c084fc",
          borderWidth: 2,
        },
        {
          id: "head-crt-1",
          type: "text",
          content: hText,
          x: 10,
          y: 25,
          width: 80,
          height: 20,
          zIndex: 5,
          fontSize: 48,
          fontWeight: "900",
          textColor: "#fef08a",
          textAlign: "center",
        },
        {
          id: "sub-crt-1",
          type: "text",
          content: sText,
          x: 10,
          y: 52,
          width: 80,
          height: 12,
          zIndex: 5,
          fontSize: 18,
          fontWeight: "700",
          textColor: "#ffffff",
          textAlign: "center",
        },
      ],
    },
  ];
}

async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
