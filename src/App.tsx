import { useState, useEffect, FormEvent } from "react";
import { Sparkles, Save, Heart, Info, EyeOff, Globe } from "lucide-react";
import { DominantMood, MoodLog, PlanetSkin, GalacticNeighbor, AIInsights } from "./types";
import MoodUniverse from "./components/MoodUniverse";
import MoodSoundtrack from "./components/MoodSoundtrack";
import MoodMap from "./components/MoodMap";
import CosmeticsStore from "./components/CosmeticsStore";

// Seeding historic logs to make the 30-day constellation sky look instantly stunning
const INITIAL_SEEDED_LOGS: MoodLog[] = [
  {
    id: "log-1",
    date: "2026-05-02",
    joy: 75,
    energy: 85,
    focus: 60,
    social: 80,
    dominantMood: DominantMood.JOYFUL,
    journal: "Had a great team meeting today, energy was super high and everyone collaborated seamlessly.",
    weatherEmoji: "✨",
    stardustAwarded: 50,
  },
  {
    id: "log-2",
    date: "2026-05-05",
    joy: 65,
    energy: 40,
    focus: 90,
    social: 30,
    dominantMood: DominantMood.FOCUSED,
    journal: "Spent 6 hours deep-diving into database optimization. Solitary, but extremely productive.",
    weatherEmoji: "💻",
    stardustAwarded: 50,
  },
  {
    id: "log-3",
    date: "2026-05-08",
    joy: 50,
    energy: 30,
    focus: 75,
    social: 15,
    dominantMood: DominantMood.REFLECTIVE,
    journal: "Spent the evening listening to ambient vinyls. Senses are calm, mind is wondering about life chapters.",
    weatherEmoji: "🌙",
    stardustAwarded: 50,
  },
  {
    id: "log-4",
    date: "2026-05-12",
    joy: 40,
    energy: 25,
    focus: 50,
    social: 10,
    dominantMood: DominantMood.SAD,
    journal: "Raining outside, feeling a bit sluggish. Just read pages of my old journal in bed.",
    weatherEmoji: "😔",
    stardustAwarded: 50,
  },
  {
    id: "log-5",
    date: "2026-05-15",
    joy: 80,
    energy: 90,
    focus: 50,
    social: 85,
    dominantMood: DominantMood.ENERGISED,
    journal: "Went out for a jog under early morning sunshine, did my personal peak record. High propulsion!",
    weatherEmoji: "⚡",
    stardustAwarded: 50,
  },
  {
    id: "log-6",
    date: "2026-05-18",
    joy: 70,
    energy: 55,
    focus: 65,
    social: 60,
    dominantMood: DominantMood.PEACEFUL,
    journal: "Morning mindfulness session. Balanced emotional orbits achieved, simple interactions felt grounding.",
    weatherEmoji: "🧘",
    stardustAwarded: 50,
  },
  {
    id: "log-7",
    date: "2026-05-20",
    joy: 45,
    energy: 70,
    focus: 35,
    social: 50,
    dominantMood: DominantMood.ANXIOUS,
    journal: "Heavy traffic and stacked design deadlines caused severe sensory flutter. Need to breathe.",
    weatherEmoji: "🌀",
    stardustAwarded: 50,
  }
];

const DEFAULT_SKINS: PlanetSkin[] = [
  {
    id: "nebula-drift",
    name: "Nebula Drift",
    price: 0,
    unlocked: true,
    gradient: "from-purple-950 via-indigo-900 to-indigo-950",
    particleColor: "#AFA9EC",
    texturePattern: "Rolling slow violet gaseous nebula vectors.",
    glowColor: "shadow-indigo-500/30",
  },
  {
    id: "cygnus-aurora",
    name: "Cygnus Aurora",
    price: 100,
    unlocked: false,
    gradient: "from-emerald-950 via-teal-800 to-cyan-950",
    particleColor: "#5DCAA5",
    texturePattern: "Slight electrostatic solar aurora drapes.",
    glowColor: "shadow-emerald-500/30",
  },
  {
    id: "sol-flare",
    name: "Sol Flare",
    price: 150,
    unlocked: false,
    gradient: "from-orange-950 via-rose-900 to-amber-950",
    particleColor: "#FAC775",
    texturePattern: "Thermal high-powered magnetic current lines.",
    glowColor: "shadow-amber-500/30",
  },
  {
    id: "dark-pulsar",
    name: "Dark Pulsar",
    price: 200,
    unlocked: false,
    gradient: "from-rose-950 via-stone-850 to-slate-950",
    particleColor: "#F0997B",
    texturePattern: "Highly focused energy beam nodes.",
    glowColor: "shadow-rose-500/10",
  },
  {
    id: "crystal-orbit",
    name: "Cosmic Crystal",
    price: 250,
    unlocked: false,
    gradient: "from-fuchsia-950 via-pink-900 to-indigo-950",
    particleColor: "#E1A1EC",
    texturePattern: "Prismatic refracted diamond matrices.",
    glowColor: "shadow-fuchsia-500/30",
  }
];

export default function App() {
  // Navigation: "planet", "universe", "commons", "store"
  const [activeTab, setActiveTab] = useState<"planet" | "universe" | "commons" | "store">("planet");

  // Core Data States with localStorage persistence
  const [logs, setLogs] = useState<MoodLog[]>(() => {
    const saved = localStorage.getItem("moodverse_logs");
    return saved ? JSON.parse(saved) : INITIAL_SEEDED_LOGS;
  });

  const [stardust, setStardust] = useState<number>(() => {
    const saved = localStorage.getItem("moodverse_stardust");
    return saved ? parseInt(saved, 10) : 150; // default points to afford some starter upgrades
  });

  const [equippedSkinId, setEquippedSkinId] = useState<string>(() => {
    return localStorage.getItem("moodverse_equipped_skin") || "nebula-drift";
  });

  const [unlockedSkinIds, setUnlockedSkinIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("moodverse_unlocked_skins");
    return saved ? JSON.parse(saved) : ["nebula-drift"];
  });

  // Today's tracking interactive variables
  const [joy, setJoy] = useState(60);
  const [energy, setEnergy] = useState(50);
  const [focus, setFocus] = useState(70);
  const [social, setSocial] = useState(40);
  const [dominantMood, setDominantMood] = useState<DominantMood>(DominantMood.REFLECTIVE);
  const [journalText, setJournalText] = useState("");

  // Telescope active neighbor visit state
  const [visitedNeighbor, setVisitedNeighbor] = useState<GalacticNeighbor | null>(null);

  // Gemini AI insights integration states
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(() => {
    const saved = localStorage.getItem("moodverse_ai_insights");
    return saved ? JSON.parse(saved) : {
      insight: "You show a high focus baseline during solitary periods. Ensure you schedule reflective slots between working orbits to optimize deep cognitive processing.",
      tuesdayStat: "Your emotional propulsion averages 18% higher during typical weekday runs.",
      periodStat: "Your calibration cycles align gracefully to a steady 28-day harmonic period index."
    };
  });
  const [aiLoading, setAiLoading] = useState(false);

  // Sync state items to localStorage on adjustment
  useEffect(() => {
    localStorage.setItem("moodverse_logs", JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem("moodverse_stardust", stardust.toString());
  }, [stardust]);

  useEffect(() => {
    localStorage.setItem("moodverse_equipped_skin", equippedSkinId);
  }, [equippedSkinId]);

  useEffect(() => {
    localStorage.setItem("moodverse_unlocked_skins", JSON.stringify(unlockedSkinIds));
  }, [unlockedSkinIds]);

  useEffect(() => {
    if (aiInsights) {
      localStorage.setItem("moodverse_ai_insights", JSON.stringify(aiInsights));
    }
  }, [aiInsights]);

  // Unlock / Equip Shop Functions
  const handleUnlockSkin = (id: string, price: number) => {
    if (stardust >= price && !unlockedSkinIds.includes(id)) {
      setStardust((prev) => prev - price);
      setUnlockedSkinIds((prev) => [...prev, id]);
    }
  };

  const handleEquipSkin = (id: string) => {
    if (unlockedSkinIds.includes(id)) {
      setEquippedSkinId(id);
    }
  };

  // Log today's state vector
  const handleAddLog = (e: FormEvent) => {
    e.preventDefault();

    // Map Dominant mood to representative emojis for the galaxy star representation
    const moodEmojis: Record<DominantMood, string> = {
      [DominantMood.REFLECTIVE]: "🌙",
      [DominantMood.ENERGISED]: "⚡",
      [DominantMood.FOCUSED]: "💻",
      [DominantMood.JOYFUL]: "✨",
      [DominantMood.ANXIOUS]: "🌀",
      [DominantMood.SAD]: "😔",
      [DominantMood.PEACEFUL]: "🧘",
    };

    const newLog: MoodLog = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      joy,
      energy,
      focus,
      social,
      dominantMood,
      journal: journalText,
      weatherEmoji: moodEmojis[dominantMood] || "⭐",
      stardustAwarded: 50,
    };

    setLogs((prev) => [newLog, ...prev]);
    setStardust((prev) => prev + 50); // reward points
    setJournalText("");
    alert("New emotional star coordinates plotted safely! You earned +50 Stardust points! 🌌");
  };

  const handleDeleteLog = (id: string) => {
    setLogs((prev) => prev.filter((l) => l.id !== id));
  };

  // Query Gemini proxy API route
  const handleRequestAIInsights = async () => {
    setAiLoading(true);
    try {
      const resp = await fetch("/api/mood/insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: logs }),
      });
      if (resp.ok) {
        const data = await resp.json();
        setAiInsights(data);
      }
    } catch (err: any) {
      console.warn("AI readout failure (using heuristic fallback values):", err.message);
    } finally {
      setAiLoading(false);
    }
  };

  // Active configurations: If telescope link is active, warp values automatically
  const activeJoy = visitedNeighbor ? visitedNeighbor.joy : joy;
  const activeEnergy = visitedNeighbor ? visitedNeighbor.energy : energy;
  const activeFocus = visitedNeighbor ? visitedNeighbor.focus : focus;
  const activeSocial = visitedNeighbor ? visitedNeighbor.social : social;
  const activeDominantMood = visitedNeighbor ? visitedNeighbor.dominantMood : dominantMood;

  const equippedSkin = DEFAULT_SKINS.find((s) => s.id === equippedSkinId) || DEFAULT_SKINS[0];
  const activeSkinGradient = visitedNeighbor ? visitedNeighbor.planetSkin : equippedSkin.gradient;

  // Particle renderings based on weather systems
  const getParticleSymbol = (mood: DominantMood) => {
    switch (mood) {
      case DominantMood.REFLECTIVE: return "✦";
      case DominantMood.ENERGISED: return "⚡";
      case DominantMood.FOCUSED: return "◼";
      case DominantMood.JOYFUL: return "🌸";
      case DominantMood.ANXIOUS: return "🌀";
      case DominantMood.SAD: return "💧";
      case DominantMood.PEACEFUL: return "☁";
      default: return "·";
    }
  };

  return (
    <div id="moodverse-root" className="min-h-screen relative overflow-x-hidden flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white">
      
      {/* Background Starry Ambiance */}
      <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0" />
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none z-0" />

      {/* Main Container Wrapper */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10 flex-1 flex flex-col justify-between">
        
        {/* Navigation Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800/80 pb-5 mb-6">
          <div className="text-center md:text-left">
            <h1 className="font-display font-medium text-2xl text-slate-100 flex items-center justify-center md:justify-start gap-2">
              <span className="text-indigo-400">🌌</span> MoodVerse
            </h1>
            <p className="text-xs text-slate-400 mt-1">Your living emotional solar system, synced globally</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1 bg-slate-950/75 p-1 rounded-xl border border-slate-900/40">
            <button
              id="tab-planet"
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "planet" ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/10" : "text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => setActiveTab("planet")}
            >
              Planet Space
            </button>
            <button
              id="tab-universe"
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "universe" ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/10" : "text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => setActiveTab("universe")}
            >
              History & Insights
            </button>
            <button
              id="tab-commons"
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "commons" ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/10" : "text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => setActiveTab("commons")}
            >
              Galactic Commons
            </button>
            <button
              id="tab-store"
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "store" ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/10" : "text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => setActiveTab("store")}
            >
              Skin Store
            </button>
          </div>
        </header>

        {/* Dynamic Telescope Mode active notification */}
        {visitedNeighbor && (
          <div className="mb-6 bg-indigo-950/40 border border-indigo-400/30 px-4 py-2.5 rounded-xl flex items-center justify-between text-indigo-300">
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Viewing <span className="font-semibold text-slate-100">{visitedNeighbor.name}</span>'s emotional weather status</span>
            </div>
            <button
              id="btn-disconnect-hdr-tel"
              onClick={() => setVisitedNeighbor(null)}
              className="text-[10px] bg-indigo-900/60 hover:bg-slate-800 text-slate-300 px-2.5 py-1 rounded border border-indigo-800 flex items-center gap-1 font-mono uppercase"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Disconnect</span>
            </button>
          </div>
        )}

        {/* Core Tab Views Routing */}
        <main className="flex-1">
          {activeTab === "planet" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left Column: Visual living planet rendering engine (Lg spans 7) */}
              <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between items-center relative overflow-hidden">
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-slate-950/90 border border-slate-900/40 px-3 py-1 rounded-full text-[11px] text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                  <span>Atmosphere: <strong className="text-indigo-400 capitalize">{activeDominantMood} Weather</strong></span>
                </div>

                {/* Main Visual Planet Stack */}
                <div className="relative w-full aspect-square max-w-[320px] my-10 flex items-center justify-center">
                  
                  {/* Outer atmospheric glowing ring (Joy dictating opacity and size) */}
                  <div
                    className="absolute rounded-full bg-gradient-to-tr from-indigo-500/20 to-teal-400/10 blur-3xl transition-all duration-300 animate-pulse-slow"
                    style={{
                      width: `${120 + activeJoy * 1.5}px`,
                      height: `${120 + activeJoy * 1.5}px`,
                      opacity: `${0.25 + activeJoy * 0.005}`,
                    }}
                  />

                  {/* Satellite Moons orbiting (Social parameter dictating quantity) */}
                  {activeSocial >= 20 && (
                    <div
                      className="absolute rounded-full border border-slate-800/30 animate-spin-slow pointer-events-none"
                      style={{
                        width: "250px",
                        height: "250px",
                        animationDuration: `${20 + (100 - activeEnergy) * 0.4}s`,
                      }}
                    >
                      <div className="absolute -top-2 left-1/2 w-4 h-4 rounded-full bg-slate-400 shadow shadow-slate-500/10 flex items-center justify-center text-[8px] border border-slate-700 select-none">
                        🌙
                      </div>
                    </div>
                  )}

                  {activeSocial >= 50 && (
                    <div
                      className="absolute rounded-full border border-slate-800/10 animate-spin-slow pointer-events-none"
                      style={{
                        width: "290px",
                        height: "290px",
                        animationDuration: `${30 + (100 - activeEnergy) * 0.6}s`,
                        animationDirection: "reverse",
                      }}
                    >
                      <div className="absolute -bottom-1.5 left-1/3 w-3 h-3 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-800 border border-slate-800 select-none flex items-center justify-center text-[7px]" />
                    </div>
                  )}

                  {activeSocial >= 80 && (
                    <div
                      className="absolute rounded-full border border-slate-800/10 animate-spin-slow pointer-events-none"
                      style={{
                        width: "330px",
                        height: "330px",
                        animationDuration: `${15 + (100 - activeEnergy) * 0.3}s`,
                      }}
                    >
                      <div className="absolute top-1/3 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-800 select-none" />
                    </div>
                  )}

                  {/* Focus Ring systems (Angular Saturn wrap) */}
                  {activeFocus >= 40 && (
                    <div
                      className="absolute border-[3px] border-slate-600/30 rounded-full h-8 w-[270px] -rotate-[16deg] pointer-events-none z-10 animate-pulse-slow"
                      style={{
                        borderStyle: activeFocus >= 85 ? "double" : "solid",
                        borderWidth: activeFocus >= 80 ? "5px" : "3px",
                      }}
                    />
                  )}

                  {/* Core Sphere Element */}
                  <div
                    className={`relative w-44 h-44 rounded-full bg-gradient-to-tr ${activeSkinGradient} shadow-2xl flex items-center justify-center overflow-hidden z-20`}
                    style={{
                      transform: `scale(${0.9 + activeJoy * 0.002})`,
                      boxShadow: `0 0 ${20 + activeJoy * 0.5}px rgba(99, 102, 241, ${0.1 + activeJoy * 0.002})`,
                    }}
                  >
                    
                    {/* Planet Terrain Layer lines (animgates based on Energy speed) */}
                    <div
                      className="absolute inset-0 opacity-[0.25] flex flex-col justify-around rotate-[12deg] pointer-events-none"
                      style={{
                        animation: `rotate-cloud ${50 + (100 - activeEnergy) * 0.9}s linear infinite`,
                      }}
                    >
                      {[...Array(6)].map((_, idx) => (
                        <div key={idx} className="h-1 bg-white rounded-full mx-2" style={{ width: `${60 + (idx % 3) * 10}%` }} />
                      ))}
                    </div>

                    {/* Meteorological Particle Swarms drifting within */}
                    <div className="absolute inset-0 pointer-events-none z-30 flex flex-wrap gap-2.5 p-3 items-center justify-center overflow-hidden">
                      {[...Array(14)].map((_, i) => {
                        const randomDelay = i * 0.4;
                        const duration = 2.5 + (100 - activeEnergy) * 0.04;
                        return (
                          <span
                            key={i}
                            className="text-[10px] select-none text-white/55 animate-float-cosmic"
                            style={{
                              animationDelay: `${randomDelay}s`,
                              animationDuration: `${duration}s`,
                            }}
                          >
                            {getParticleSymbol(activeDominantMood)}
                          </span>
                        );
                      })}
                    </div>

                    {/* Central Atmosphere Glyph */}
                    <span className="text-3xl relative z-40 select-none animate-float-cosmic drop-shadow-md">
                      {activeDominantMood === DominantMood.REFLECTIVE ? "🌙" :
                       activeDominantMood === DominantMood.ENERGISED ? "⚡" :
                       activeDominantMood === DominantMood.FOCUSED ? "💻" :
                       activeDominantMood === DominantMood.JOYFUL ? "✨" :
                       activeDominantMood === DominantMood.ANXIOUS ? "🌀" :
                       activeDominantMood === DominantMood.SAD ? "😔" : "🧘"}
                    </span>
                  </div>

                </div>

                {/* Generative Audio Soundtrack component */}
                <div className="w-full relative z-30 mt-4">
                  <MoodSoundtrack
                    currentMood={{
                      dominantMood: activeDominantMood,
                      joy: activeJoy,
                      energy: activeEnergy,
                      focus: activeFocus,
                      social: activeSocial,
                    }}
                  />
                </div>

              </div>

              {/* Right Column: Mood Logging Controllers (Lg spans 5) */}
              <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-5">
                    <h3 className="font-display font-medium text-sm text-slate-100 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <span>Celestial Telemetry</span>
                    </h3>
                    <div className="text-[10px] bg-slate-950 font-mono text-indigo-400 px-2 py-1 rounded border border-slate-900">
                      🪙 {stardust} points
                    </div>
                  </div>

                  <form onSubmit={handleAddLog} className="space-y-4">
                    
                    {/* Mood State selectors */}
                    <div>
                      <label className="text-xs text-slate-400 font-mono block mb-2">Dominant Emotional Orbit</label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {Object.values(DominantMood).map((mood) => {
                          const isSelected = dominantMood === mood;
                          return (
                            <button
                              key={mood}
                              type="button"
                              id={`mood-opt-${mood.toLowerCase()}`}
                              onClick={() => {
                                if (visitedNeighbor) setVisitedNeighbor(null); // break telescope
                                setDominantMood(mood);
                              }}
                              className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                isSelected
                                  ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/80 shadow"
                                  : "bg-slate-950/40 text-slate-400 border-slate-900 hover:text-slate-200"
                              }`}
                            >
                              <span>
                                {mood === DominantMood.REFLECTIVE ? "🌙" :
                                 mood === DominantMood.ENERGISED ? "⚡" :
                                 mood === DominantMood.FOCUSED ? "💻" :
                                 mood === DominantMood.JOYFUL ? "✨" :
                                 mood === DominantMood.ANXIOUS ? "🌀" :
                                 mood === DominantMood.SAD ? "😔" : "🧘"}
                              </span>
                              <span className="ml-1 divide-x-2 block sm:inline">{mood}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Today's Sliders */}
                    <div className="space-y-3.5 pt-2">
                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                          <span>Joy Atmosphere</span>
                          <span className="text-indigo-400 font-bold">{joy}%</span>
                        </div>
                        <input
                          type="range"
                          id="slider-joy"
                          min="0"
                          max="100"
                          value={joy}
                          onChange={(e) => {
                            if (visitedNeighbor) setVisitedNeighbor(null);
                            setJoy(parseInt(e.target.value, 10));
                          }}
                          className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                          <span>Energy Drive (Speed)</span>
                          <span className="text-emerald-400 font-bold">{energy}%</span>
                        </div>
                        <input
                          type="range"
                          id="slider-energy"
                          min="0"
                          max="100"
                          value={energy}
                          onChange={(e) => {
                            if (visitedNeighbor) setVisitedNeighbor(null);
                            setEnergy(parseInt(e.target.value, 10));
                          }}
                          className="w-full accent-emerald-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                          <span>Focus Density (Concentric Rings)</span>
                          <span className="text-amber-400 font-bold">{focus}%</span>
                        </div>
                        <input
                          type="range"
                          id="slider-focus"
                          min="0"
                          max="100"
                          value={focus}
                          onChange={(e) => {
                            if (visitedNeighbor) setVisitedNeighbor(null);
                            setFocus(parseInt(e.target.value, 10));
                          }}
                          className="w-full accent-amber-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                          <span>Social Outreach (Companion Moons)</span>
                          <span className="text-rose-400 font-bold">{social}%</span>
                        </div>
                        <input
                          type="range"
                          id="slider-social"
                          min="0"
                          max="100"
                          value={social}
                          onChange={(e) => {
                            if (visitedNeighbor) setVisitedNeighbor(null);
                            setSocial(parseInt(e.target.value, 10));
                          }}
                          className="w-full accent-rose-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Journal Section */}
                    <div className="pt-2">
                      <label htmlFor="journal-input" className="text-xs text-slate-400 font-mono block mb-1">Optional Journal Thought</label>
                      <textarea
                        id="journal-input"
                        rows={3}
                        value={journalText}
                        onChange={(e) => setJournalText(e.target.value)}
                        placeholder="Write dynamic logs... E.g., 'Met friendly stars today...' or period tracking notes..."
                        className="w-full bg-slate-950/80 rounded-xl border border-slate-900 p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
                      />
                    </div>

                    {/* Submit Log */}
                    <button
                      type="submit"
                      id="btn-log-mood"
                      className="w-full bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-medium py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/15"
                    >
                      <Save className="w-4 h-4" />
                      <span>Log Vector & Claim +50 Stardust</span>
                    </button>

                  </form>
                </div>

                <div className="mt-5 p-3 rounded-lg bg-slate-950/40 border border-slate-950 flex items-start gap-2">
                  <Info className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Tweak sliders to morph the weather model in real-time. Social ratings add small companion moons. Focus ratios generate planetary Saturn rings.
                  </p>
                </div>
              </div>

            </div>
          )}

          {activeTab === "universe" && (
            <MoodUniverse
              logs={logs}
              onDeleteLog={handleDeleteLog}
              onRefreshAI={handleRequestAIInsights}
              aiInsights={aiInsights}
              aiLoading={aiLoading}
            />
          )}

          {activeTab === "commons" && (
            <MoodMap
              onVisitNeighbor={(neighbor) => setVisitedNeighbor(neighbor)}
              activeVisitedNeighbor={visitedNeighbor}
            />
          )}

          {activeTab === "store" && (
            <CosmeticsStore
              stardustBalance={stardust}
              equippedSkinId={equippedSkinId}
              unlockedSkinIds={unlockedSkinIds}
              onUnlockSkin={handleUnlockSkin}
              onEquipSkin={handleEquipSkin}
              skins={DEFAULT_SKINS}
            />
          )}
        </main>

        {/* Global Footer */}
        <footer className="mt-12 pt-5 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
          <div className="flex items-center gap-1 font-sans">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for your cosmic wellbeing</span>
          </div>

          <div className="flex items-center gap-1 font-mono text-[10px]">
            <Globe className="w-3.5 h-3.5 text-slate-600" />
            <span>MOODVERSE HUB CALIBRATED</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
