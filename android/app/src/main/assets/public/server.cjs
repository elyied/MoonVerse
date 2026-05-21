var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var aiClient = null;
function getAi() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.post("/api/mood/insight", async (req, res) => {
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
      "periodStat": "A health or biological baseline correlation, e.g., 'A pattern suggests a 20% dip in social drive every third week\u2014an ideal window for quiet reflection.'"
    }
    Return ONLY JSON. Do not include markdown wraps or anything other than the raw JSON string.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);
  } catch (error) {
    console.warn("AI Insight error (falling back to local heuristic analysis):", error.message);
    const history = req.body.history || [];
    let avgJoy = 50;
    let avgEnergy = 50;
    let avgFocus = 50;
    let avgSocial = 50;
    if (history.length > 0) {
      avgJoy = history.reduce((acc, item) => acc + (item.joy || 0), 0) / history.length;
      avgEnergy = history.reduce((acc, item) => acc + (item.energy || 0), 0) / history.length;
      avgFocus = history.reduce((acc, item) => acc + (item.focus || 0), 0) / history.length;
      avgSocial = history.reduce((acc, item) => acc + (item.social || 0), 0) / history.length;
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
app.post("/api/mood/ambient-soundtrack", async (req, res) => {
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
        responseMimeType: "application/json"
      }
    });
    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);
  } catch (err) {
    console.warn("AI Soundtrack error (using fallback local generator):", err.message);
    const { dominantMood, joy, energy, focus } = req.body;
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
      baseFreq = 98;
      modFreq = 0.2;
      filterCut = 250;
    } else if (dominantMood === "Joyful" || dominantMood === "Energised") {
      title = "Solar Wind Synthesizer";
      description = "Warming frequency modules crafted to stimulate creative pathways.";
      oType = "triangle";
      baseFreq = 220;
      modFreq = 5.5;
      filterCut = 1200;
    } else if (dominantMood === "Focused") {
      title = "Focus Octave Stream";
      description = "A stable linear tone to center high-attention workflows.";
      oType = "sine";
      baseFreq = 146.8;
      modFreq = 1;
      filterCut = 480;
    } else if (dominantMood === "Anxious" || dominantMood === "Angry" || dominantMood === "Sad") {
      title = "Quietude Shield";
      description = "Calming drift designed to anchor turbulent or hyperactive neurological streams.";
      oType = "triangle";
      baseFreq = 82.4;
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
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}
start();
//# sourceMappingURL=server.cjs.map
