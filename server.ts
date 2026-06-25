import express from "express";
import path from "path";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";


// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API: Architect Endpoint
app.post("/api/gemini/architect", async (req, res) => {
  try {
    const { idea, language = "fa", customInputs } = req.body;
    
    if (!idea) {
      res.status(400).json({ error: "App idea is required" });
      return;
    }

    const ai = getGeminiClient();

    const systemPrompt = `
You are an expert, elite Full-Stack Software Architect and Technical Consultant.
Your task is to analyze a user's software idea and design a comprehensive development blueprint.
The response MUST be a valid JSON object matching this TypeScript interface:

interface AppBlueprint {
  appName: string;
  appNameFa: string;
  descriptionFa: string;
  descriptionEn: string;
  targetAudienceFa: string;
  targetAudienceEn: string;
  coreFeatures: Array<{
    titleFa: string;
    titleEn: string;
    descFa: string;
    descEn: string;
    complexity: 'Low' | 'Medium' | 'High';
    timeEstimateFa: string;
    timeEstimateEn: string;
  }>;
  screens: Array<{
    nameFa: string;
    nameEn: string;
    descriptionFa: string;
    descriptionEn: string;
    components: string[];
  }>;
  databaseSchema: {
    recommendedDb: 'Firestore' | 'PostgreSQL' | 'Local Storage';
    explanationFa: string;
    explanationEn: string;
    schemaStructure: string; // Markdown or detailed text detailing collections/tables
  };
  suggestedStack: string[];
  codeExample: string; // A highly relevant React/TypeScript code snippet or structure of how to start building the key features
  stepByStepGuide: Array<{
    titleFa: string;
    titleEn: string;
    descFa: string;
    descEn: string;
  }>;
}

Provide highly descriptive, creative, and professional names and structures. Make sure to respond in perfect Persian (Farsi) for the Fa fields and perfect English for the En fields.
`;

    const userPrompt = `
Analyze and architect this software idea:
"${idea}"
${customInputs ? `Additional context: ${JSON.stringify(customInputs)}` : ""}

Generate a highly structured, beautiful, and complete blueprint using the requested JSON format. Ensure all strings are fully formulated (do not use placeholder text or mock summaries like "To be defined later..."). Provide actual schemas and actual React code structure in codeExample.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response received from Gemini");
    }

    const parsedData = JSON.parse(text.trim());
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Architect API Error:", error);
    res.status(500).json({
      error: "Failed to generate software blueprint",
      details: error.message || error,
    });
  }
});

// --- GITHUB INTEGRATION ENDPOINTS ---

// 1. Get GitHub Auth URL
app.get("/api/auth/github/url", (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(400).json({ error: "GITHUB_CLIENT_ID is not configured in the environment variables." });
    return;
  }
  
  // Get redirect_uri from query parameter or detect from referer header or env
  let redirectUri = req.query.redirect_uri as string;
  if (!redirectUri) {
    const origin = req.headers.referer || process.env.APP_URL || "http://localhost:3000";
    // Parse origin cleanly
    try {
      const originUrl = new URL(origin);
      redirectUri = `${originUrl.origin}/api/auth/github/callback`;
    } catch {
      redirectUri = `${origin}/api/auth/github/callback`;
    }
  }
  
  const state = Math.random().toString(36).substring(7);
  const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=repo,user&state=${state}`;
  
  res.json({ url: githubAuthUrl });
});

// 2. GitHub Auth Callback (handles trailing slash variants)
app.get(["/api/auth/github/callback", "/api/auth/github/callback/"], async (req, res) => {
  const code = req.query.code as string;
  if (!code) {
    res.send(`
      <html>
        <body style="font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background-color: #0f172a; color: #f1f5f9; text-align: center;">
          <h2 style="color: #ef4444;">Authorization Code Missing</h2>
          <p>No authorization code returned from GitHub. Closing window...</p>
          <script>setTimeout(() => window.close(), 3000);</script>
        </body>
      </html>
    `);
    return;
  }

  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const tokenData = await tokenResponse.json() as { access_token?: string; error?: string; error_description?: string };

    if (tokenData.error || !tokenData.access_token) {
      throw new Error(tokenData.error_description || tokenData.error || "Failed to exchange OAuth code for token");
    }

    const accessToken = tokenData.access_token;

    // Send successful authentication token to the parent window and close popup
    res.send(`
      <html>
        <head>
          <title>GitHub Authorized</title>
          <style>
            body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background-color: #0f172a; color: #f1f5f9; text-align: center; }
            .spinner { border: 4px solid rgba(255,255,255,0.1); width: 36px; height: 36px; border-radius: 50%; border-left-color: #6366f1; animation: spin 1s linear infinite; margin-bottom: 16px; }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            h2 { margin: 0 0 8px 0; color: #fff; }
            p { color: #94a3b8; font-size: 14px; margin: 0; }
          </style>
        </head>
        <body>
          <div class="spinner"></div>
          <h2>GitHub Connected!</h2>
          <p>Synchronizing your secure session and closing window...</p>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'GITHUB_AUTH_SUCCESS', token: '${accessToken}' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
        </body>
      </html>
    `);
  } catch (error: any) {
    console.error("GitHub OAuth Callback Error:", error);
    res.send(`
      <html>
        <body style="font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background-color: #0f172a; color: #f1f5f9; text-align: center; padding: 20px;">
          <h2 style="color: #ef4444;">GitHub Connection Failed</h2>
          <p style="color: #94a3b8; margin: 10px 0 20px 0;">Error details: ${error.message || error}</p>
          <button onclick="window.close()" style="background-color: #334155; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: bold;">Close Window</button>
        </body>
      </html>
    `);
  }
});

// 3. Get Authenticated User Profile
app.get("/api/github/user", async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ error: "No github token provided." });
    return;
  }

  try {
    const response = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `token ${token}`,
        "User-Agent": "aistudio-build",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub responded with status ${response.status}`);
    }

    const userData = await response.json();
    res.json(userData);
  } catch (error: any) {
    console.error("GitHub Get User Error:", error);
    res.status(500).json({ error: error.message || "Failed to retrieve GitHub user profile." });
  }
});

// 4. Push Codebase (Create Repo + Upload Files)
app.post("/api/github/push", async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ error: "No github token provided." });
    return;
  }

  const { repoName, description, isPrivate } = req.body;
  if (!repoName) {
    res.status(400).json({ error: "Repository name is required." });
    return;
  }

  try {
    // A. Create the repository on user's GitHub
    console.log(`Creating GitHub repo: ${repoName} (private: ${isPrivate})`);
    const createRepoResponse = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `token ${token}`,
        "User-Agent": "aistudio-build",
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: repoName,
        description: description || "Ambient Persian Lockscreen Hub & Blueprint Showcase",
        private: !!isPrivate,
        auto_init: false,
      }),
    });

    if (!createRepoResponse.ok) {
      const errData = await createRepoResponse.json() as any;
      console.error("GitHub Create Repo Error:", errData);
      throw new Error(errData.message || `Failed to create repository: ${createRepoResponse.statusText}`);
    }

    const repoInfo = await createRepoResponse.json() as any;
    const owner = repoInfo.owner.login;
    const repo = repoInfo.name;
    const htmlUrl = repoInfo.html_url;

    // B. List of local files in the workspace to upload
    const filesToPush = [
      "package.json",
      "tsconfig.json",
      "vite.config.ts",
      "index.html",
      ".gitignore",
      "server.ts",
      ".env.example",
      "src/main.tsx",
      "src/App.tsx",
      "src/index.css",
      "src/types.ts",
      "src/components/Prototypes.tsx",
      "src/components/Wizard.tsx",
      "src/components/SandboxedPreview.tsx"
    ];

    const pushResults: Array<{ file: string; success: boolean; error?: string }> = [];

    for (const filePath of filesToPush) {
      try {
        const fullPath = path.join(process.cwd(), filePath);
        
        // Ensure the file exists
        if (!fs.existsSync(fullPath)) {
          console.warn(`File ${filePath} does not exist. Skipping...`);
          continue;
        }

        const fileContent = await fs.promises.readFile(fullPath);
        const base64Content = fileContent.toString("base64");

        const putResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`, {
          method: "PUT",
          headers: {
            Authorization: `token ${token}`,
            "User-Agent": "aistudio-build",
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            message: `chore: initial commit of ${filePath}`,
            content: base64Content,
          }),
        });

        if (!putResponse.ok) {
          const errData = await putResponse.json() as any;
          throw new Error(errData.message || `HTTP ${putResponse.status}`);
        }

        pushResults.push({ file: filePath, success: true });
      } catch (err: any) {
        console.error(`Failed to push file ${filePath}:`, err);
        pushResults.push({ file: filePath, success: false, error: err.message || err });
      }
    }

    res.json({
      success: true,
      repoUrl: htmlUrl,
      repoFullName: `${owner}/${repo}`,
      filesCommitted: pushResults.filter(r => r.success).length,
      totalFiles: filesToPush.length,
      details: pushResults
    });

  } catch (error: any) {
    console.error("GitHub Push Codebase Error:", error);
    res.status(500).json({ error: error.message || "Failed to push codebase to GitHub." });
  }
});

// Configure Vite or Static Assets depending on Environment
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite Development Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving compiled static assets for production...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupViteOrStatic();
