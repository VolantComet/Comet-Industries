import { GoogleGenAI } from "@google/genai";
import { Asset } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an expert frontend web developer. 
Your task is to generate a single, complete HTML file based on the user's prompt and any provided reference images/assets.
The HTML must use Tailwind CSS for styling (include the CDN link).
The design should be extremely professional, modern, responsive, and visually impressive. 
Avoid using blue colors unless explicitly requested; prefer monochrome, grayscale, or sophisticated aesthetics.
Do not use any external CSS files or JS files other than Tailwind CDN and standard browser APIs.
You may use FontAwesome or Google Fonts via CDN.
Return ONLY the raw HTML string. Do not wrap it in markdown code blocks.
`;

export const generateWebsiteContent = async (prompt: string, assets: Asset[] = []): Promise<string> => {
  try {
    const parts: any[] = [{ text: prompt }];

    // Add image assets to the prompt
    assets.forEach(asset => {
      if (asset.type === 'image' && asset.data) {
        // Extract base64 data (remove data:image/png;base64, prefix if present)
        const base64Data = asset.data.split(',')[1];
        if (base64Data) {
            parts.push({
                inlineData: {
                    mimeType: asset.mimeType,
                    data: base64Data
                }
            });
        }
      } else if (asset.type === 'text') {
          parts.push({ text: `\n[Context from uploaded file ${asset.name}]:\n${asset.data}` });
      }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    let text = response.text || '';
    
    // Cleanup markdown if present
    if (text.startsWith('```html')) {
      text = text.replace(/^```html\n/, '').replace(/\n```$/, '');
    } else if (text.startsWith('```')) {
      text = text.replace(/^```\n/, '').replace(/\n```$/, '');
    }

    return text;
  } catch (error) {
    console.error("Error generating website:", error);
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Error</title>
          <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body class="h-screen w-full flex items-center justify-center bg-zinc-900 text-zinc-100 font-sans">
          <div class="text-center p-8 border border-zinc-800 rounded-xl bg-black/50 max-w-md">
              <h1 class="text-xl font-light mb-4 tracking-wide text-red-400">Generation System Error</h1>
              <p class="mb-6 text-zinc-400 font-light">Unable to process the request at this time.</p>
              <div class="text-xs text-zinc-600 font-mono bg-zinc-900/50 p-4 rounded text-left overflow-auto border border-zinc-800/50">
                ${error instanceof Error ? error.message : 'Unknown error'}
              </div>
          </div>
      </body>
      </html>
    `;
  }
};