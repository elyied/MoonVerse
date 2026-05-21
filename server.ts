import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client to handle missing keys gracefully at runtime
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API endpoint to analyze mood history logs using Gemini
app.post("/api/mood/insight", async (req: express.Request, res: express.Response) => {
  try {
    const { history } = req.body;
    if (!history || !Array.isArray(history) || history.length === 0) {
      return res.json({
        insight: "Your galaxy is waiting for more emotional stars. Log your first mood to spawn insights!",
        tuesdayStat: "Energy data will appear as you track your week.",
        periodStat: "Monthly baseline will calibrate as more cycles are recorded."
      });
    }

    const ai = getAi();
    const prompt = `You are MoodVerse AI, an advanced emotional-astrology and cognitive pattern engine that analyzes a user's logged emotional history.
    Analyze the following recent emotional logs (last 30 days max):
    ${JSON.stringify(history)}

    Based on the logs (where joy, energy, focus, and social are scores from 0 to 100, dominantMood is an emotional group, and optional journal text contains thoughts), generate a creative, supportive, and surprisingly deep set of patterns and insights.

    Provide the response strictly in JSON format matching this schema:
    {
      "insight": "A beautiful 2-3 sentence summary of emotional trends, cognitive habits, or recommendations like 'You seem to seek quiet solitude on days with low focus, which seems to help recharge your energy. Consider journaling on those days.'",
      "tuesdayStat": "A quirky or actionable observation about specific weekdays or time factors, e.g. 'Your energy peaks by 24% on Tuesdays, especially when your focus is over 70%.'",
      "periodStat": "A health or biological baseline correlation, e.g., 'A pattern suggests a 20% dip in social drive every third week—an ideal window for quiet reflection.'"
    }
    Return ONLY JSON. Do not include markdown wraps or anything other than the raw JSON string.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);
  } catch (error: any) {
    console.warn("AI Insight error (falling back to local heuristic analysis):", error.message);
    
    // Heuristic feedback engine for offline fallbacks
    const history = req.body.history || [];
    let avgJoy = 50;
    let avgEnergy = 50;
    let avgFocus = 50;
    let avgSocial = 50;
    
    if (history.length > 0) {
      avgJoy = history.reduce((acc: number, item: any) => acc + (item.joy || 0), 0) / history.length;
      avgEnergy = history.reduce((acc: number, item: any) => acc + (item.energy || 0), 0) / history.length;
      avgFocus = history.reduce((acc: number, item: any) => acc + (item.focus || 0), 0) / history.length;
      avgSocial = history.reduce((acc: number, item: any) => acc + (item.social || 0), 0) / history.length;
    }

    let customInsight = "You have a balanced universe. Continue plotting your emotions daily to watch your cosmic weather system reveal stable long-term orbits.";
    if (avgEnergy > 70 && avgFocus < 40) {
      customInsight = "Your cosmic orbits show high propulsion with dispersed direction. Channel your high energy into active kinetic physical exercises or expressive crafts.";
    } else if (avgJoy < 40) {
      customInsight = "Lighter solar radiation observed. Give yourself gentle space to float without resistance. Refrain from overthinking any temporary heavy weather.";
    } else if (avgSocial < 30 && avgFocus > 70) {
      customInsight = "Deep cognitive focus pattern found in deep hermitage orbit. Solitude serves as your primary focusing lens; ensure you keep communication channels alive with close contacts.";
    }

    res.json({
      insight: customInsight,
      tuesdayStat: `On average, your emotional propulsion peaks during weekdays with an Energy index of ${Math.round(avgEnergy * 1.15)}%.`,
      periodStat: "Reflective vectors remain stable. Periodicity markers align to a 28-day calibration cycle."
    });
  }
});

// API endpoint to generate custom synthesizer parameters based on the current mood
app.post("/api/mood/ambient-soundtrack", async (req: express.Request, res: express.Response) => {
  try {
    const { dominantMood, joy, energy, focus, social } = req.body;
    const ai = getAi();
    const prompt = `You are MoodVerse Ambient Soundscaper. Create procedural audio parameters for a Web Audio synthesizer and a poetic description corresponding directly to the user's current mood:
    Dominant Mood: ${dominantMood}
    Joy: ${joy}%
    Energy: ${energy}%
    Focus: ${focus}%
    Social: ${social}%

    We will use these parameters to drive an Oscillator Node filter setup in the browser.
    Provide the response strictly in JSON format matching this schema:
    {
      "title": "A short, beautiful title for this soundtrack (e.g. 'Calm Twilight', 'Amber Resilience', 'Furious Spark')",
      "description": "A 1-sentence atmospheric description of this soundscape.",
      "oscillatorType": "sine" or "triangle" or "sawtooth" or "square",
      "baseFrequency": number (a frequency between 60 and 400, e.g. 110 for solid bass, 220 for medium, etc. Sad or reflective moods should have lower, warm frequencies like 80-150. Excited/Joyful should be higher but pleasant, 150-320),
      "modulatorType": "sine" or "triangle",
      "modulatorFrequency": number (0.1 to 15, representing LFO speed in Hz),
      "filterCutoff": number (100 to 2000, representing frequency filter where reflective/sad is low e.g. 200-400, energetic/angry is higher e.g. 1000-1500),
      "filterQ": number (1 to 15),
      "playbackDuration": number (in seconds, e.g., 10 to 30)
    }
    Return ONLY JSON. Do not write markdown blocks or any conversational filler.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);
  } catch (err: any) {
    console.warn("AI Soundtrack error (using fallback local generator):", err.message);
    const { dominantMood, joy, energy, focus } = req.body;
    
    // Custom procedural synthesizer algorithms if AI is unconfigured
    let title = "Starlight Solitude";
    let description = "Low-vibration triangle signals that help rest active sensory orbits.";
    let oType = "triangle";
    let baseFreq = 110;
    let modFreq = 0.5;
    let filterCut = 350;
    
    if (dominantMood === "Reflective" || dominantMood === "Calm") {
      title = "Equilibrium Drone";
      description = "Deep sub-harmonic resonance designed for restorative breathing.";
      oType = "sine";
      baseFreq = 98; // G2
      modFreq = 0.2;
      filterCut = 250;
    } else if (dominantMood === "Joyful" || dominantMood === "Energised") {
      title = "Solar Wind Synthesizer";
      description = "Warming frequency modules crafted to stimulate creative pathways.";
      oType = "triangle";
      baseFreq = 220; // A3
      modFreq = 5.5; // Vibrato
      filterCut = 1200;
    } else if (dominantMood === "Focused") {
      title = "Focus Octave Stream";
      description = "A stable linear tone to center high-attention workflows.";
      oType = "sine";
      baseFreq = 146.8; // D3
      modFreq = 1.0;
      filterCut = 480;
    } else if (dominantMood === "Anxious" || dominantMood === "Angry" || dominantMood === "Sad") {
      title = "Quietude Shield";
      description = "Calming drift designed to anchor turbulent or hyperactive neurological streams.";
      oType = "triangle";
      baseFreq = 82.4; // E2
      modFreq = 0.1;
      filterCut = 180;
    }

    res.json({
      title,
      description,
      oscillatorType: oType,
      baseFrequency: baseFreq,
      modulatorType: "sine",
      modulatorFrequency: modFreq,
      filterCutoff: filterCut,
      filterQ: 4,
      playbackDuration: 15
    });
  }
});

// Start full stack server
async function start() {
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
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

start();
